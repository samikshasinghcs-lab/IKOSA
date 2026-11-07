"""Static guardrail checks for Batch 4 API contracts. Not a substitute for runtime tests."""
from pathlib import Path

root = Path(__file__).resolve().parents[1]
server = (root / 'server.ts').read_text(encoding='utf-8')
register = (root / 'IMPLEMENTATION_REGISTER.md').read_text(encoding='utf-8')
scenario_ui = (root / 'src/components/Segment16ScenarioView.tsx').read_text(encoding='utf-8')
intervention_ui = (root / 'src/components/Segment17InterventionView.tsx').read_text(encoding='utf-8')
accountability_ui = (root / 'src/components/Segment20AccountabilityView.tsx').read_text(encoding='utf-8')
checks = {
    'scenario simulation refuses missing validated inputs': "status: 'rejected_insufficient_data'" in server and '422' in server,
    'scenario fallback no longer emits fixed impact constants': 'primaryImpactMagnitude: -38.5' not in server,
    'approval cannot trust request-body reviewer identity': 'reviewerName' not in server and 'authenticated institutional identity provider' in server,
    'caller-supplied animal role is not trusted': "const { category, endangeredOnly, role }" not in server,
    'community receipt uses cryptographic SHA-256': "createHash('sha256')" in server,
    'community reports are not seeded from demo fixtures': 'let liveCommunityReports: any[] = []' in server,
    'public community reports are redacted': 'dataClassification: \'redacted_summary\'' in server,
    'welfare submissions validate five score fields': "'behaviouralFreedomScore'" in server and 'body[key] > 100' in server,
    'register does not claim production readiness': 'Not production-verified' in register,
    'scenario UI hides canned numeric simulation': 'const simulationResult: ScenarioSimulationResult | null = null' in scenario_ui,
    'intervention UI does not locally approve decisions': 'handleApproveIntervention' not in intervention_ui and 'Approval is disabled' in intervention_ui,
    'community UI does not promise guaranteed confidentiality': 'Anonymity & Whistleblower Protection Guaranteed' not in accountability_ui and 'Submission disabled pending secure backend' in accountability_ui,
}
failed = [name for name, passed in checks.items() if not passed]
for name, passed in checks.items():
    print(('PASS' if passed else 'FAIL') + ' — ' + name)
print(f'\n{len(checks) - len(failed)}/{len(checks)} static guardrail checks passed.')
if failed:
    raise SystemExit(1)
