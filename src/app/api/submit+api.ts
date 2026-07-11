import { getSupabaseAdmin, getUserFromUrl } from "@/lib/supabase-admin";
import { StatusError } from "expo-server";
import {runTaskAsync} from "@/lib/run-task"
import { CaseResult , outcomeStatusLabel , runAllTestCases , parseTestCases} from "@/lib/judge";


function overallStatus(results: CaseResult[]) {
    if (results.every((r) => r.outcome === 'accepted')) return 'accepted' as const
    if (results.some((r) => r.outcome === 'error')) return 'error' as const
    return 'wrong-answer' as const
  }

export async function POST(request : Request){

    try {
      const user = await getUserFromUrl(request);
  
      if(!user) throw new StatusError(401 , 'unauthorized');
  
      const {problemId , language ,  sourceCode} = await request.json();
  
      if(!problemId || !sourceCode) throw new Error('`problemId` and `sourceCode` are required.');
  
      const admin = getSupabaseAdmin();
  
      const {data : problem} = await admin.from('problems').select('id , test_cases').eq('id' , problemId).maybeSingle();
  
      if(!problem) throw new StatusError(404 , 'Problem not found');
  
      const testCases = parseTestCases(problem.test_cases);
  
      if(!testCases.length) throw new StatusError(400 , 'Test cases not configured');
  
      const results = await runTaskAsync(() => runAllTestCases({
          language,
          sourceCode,
          testCases
      }));
  
      const status = overallStatus(results);
      const statusLabel = outcomeStatusLabel(status);
      const times = results.map((r) => r.timeSec).filter((t): t is number => t != null)
      const memories = results.map((r) => r.memoryKb).filter((m): m is number => m != null)
  
      const { data: submission, error: submissionError } = await admin
      .from('submissions')
      .insert({
        user_id: user.id,
        problem_id: problemId,
        source_code: { [language]: sourceCode },
        language,
        status: statusLabel,
        memory: memories.length ? `${Math.max(...memories)} KB` : null,
        time: times.length ? `${Math.max(...times).toFixed(3)} s` : null,
      })
      .select('id')
      .single()
  
  
      if(submissionError || !submission) {
          throw new StatusError(500 , submissionError?.message ?? 'Failed to save submission');
      }
  
      await admin.from('test_case_results').insert(
          results.map((result) => ({
            submission_id: submission.id,
            test_case: result.index + 1,
            passed: result.outcome === 'accepted',
            stdout: result.actualOutput,
            expected: result.expectedOutput,
            stderr: result.stderr || null,
            status: outcomeStatusLabel(result.outcome),
            memory: result.memoryKb != null ? `${result.memoryKb} KB` : null,
            time: result.timeSec != null ? `${result.timeSec.toFixed(3)} s` : null,
          }))
        )
  
        const solved = status === "accepted";
        if (solved) {
          await admin.from('problem_solved').upsert(
            { user_id: user.id, problem_id: problemId },
            { onConflict: 'user_id,problem_id', ignoreDuplicates: true }
          )
        }
  
  
        return Response.json({
          submissionId: submission.id,
          status: statusLabel,
          solved,
          passed: results.filter((r) => r.outcome === 'accepted').length,
          total: results.length,
          results,
        })
    } catch (error) {
      console.error("Backend Crash Intercepted:", error);
  
      return Response.json(
        { 
          error: "Internal Server Error", 
          message: error.message 
        }, 
        { status: 500 }
      );
    }
}