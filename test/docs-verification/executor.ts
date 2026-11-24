import {
  verifyGettingStartedApp,
  verifyCoreConceptsDi,
  verifyHttpRoutingMiddleware,
  verifyValidationAndBodyParsing,
  verifySecuritySuite,
  verifyErrorHandling,
  verifyDatabaseIntegration,
  verifyCliProjectPlan,
  verifyUsersCrudLifecycle,
} from "./fixtures.ts";
import type { ExecutionResult } from "./types.ts";

export async function executeAllVerificationFixtures(): Promise<ExecutionResult[]> {
  const runners: Array<() => Promise<ExecutionResult>> = [
    verifyGettingStartedApp,
    verifyCoreConceptsDi,
    verifyHttpRoutingMiddleware,
    verifyValidationAndBodyParsing,
    verifySecuritySuite,
    verifyErrorHandling,
    verifyDatabaseIntegration,
    verifyCliProjectPlan,
    verifyUsersCrudLifecycle,
  ];

  const results: ExecutionResult[] = [];
  for (const runner of runners) {
    const res = await runner();
    results.push(res);
  }
  return results;
}
