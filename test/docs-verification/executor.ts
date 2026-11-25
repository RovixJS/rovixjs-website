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
  verifyApplicationAndHttpLifecycles,
  verifyObservabilityAndLogging,
  verifyCliGeneratorsAndDoctor,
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
    verifyApplicationAndHttpLifecycles,
    verifyObservabilityAndLogging,
    verifyCliGeneratorsAndDoctor,
  ];

  const results: ExecutionResult[] = [];
  for (const runner of runners) {
    const res = await runner();
    results.push(res);
  }
  return results;
}
