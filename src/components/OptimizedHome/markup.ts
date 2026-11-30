// Authored HTML and SVG stay readable; Docusaurus renders this trusted static content.
import resultsChart from './resultsChart';
const markup = `<div class="read-progress" id="read-progress" aria-hidden="true"></div>
  <div class="suite-bar">
    <div class="suite-bar-inner">
      <div class="suite-brand">TMLR Group · Alpha research suite</div>
      <div class="suite-links">
        <a class="suite-link is-active" href="https://alphaapollo.org/" target="_blank" rel="noopener"><span class="dot dot-apollo"></span>AlphaApollo · Execute</a>
        <a class="suite-link " href="https://alphadiana.org/" target="_blank" rel="noopener"><span class="dot dot-diana"></span>AlphaDiana · Measure</a>
        <a class="suite-link " href="https://alphahebe.org/" target="_blank" rel="noopener"><span class="dot dot-hebe"></span>AlphaHebe · Optimize</a>
      </div>
    </div>
  </div>

  <header class="site-header">
    <div class="container header-inner">
      <a class="brand-home" href="#top"><svg class="nav-logo" viewBox="50 148 1155 930" aria-hidden="true" focusable="false"><image href="/img/brand/red-a-logo.svg" width="1254" height="1254" /></svg><span>AlphaApollo</span></a>
      <nav class="site-nav" aria-label="AlphaApollo sections">
        <a href="#domains">Domains</a>
        <a href="#results">Results</a>
        <a href="#architecture">Architecture</a>
        <a href="#quickstart">Quick start</a>
        <a href="#citation">Citation</a>
      </nav>
      <a class="btn-outline-sm" href="https://arxiv.org/abs/2510.06261" target="_blank" rel="noopener">Paper</a>
    </div>
  </header>

  <section class="hero" id="top">
    <div class="container hero-inner">
      <div class="hero-eyebrow">Open research system · TMLR Group</div>
      <div class="hero-lockup"><svg class="hero-logo" viewBox="50 148 1155 930" aria-hidden="true" focusable="false"><image href="/img/brand/red-a-logo.svg" width="1254" height="1254" /></svg><span class="hero-wordmark">AlphaApollo</span></div>
      <h1 class="hero-title">Deep agentic reasoning for math, software, biology, and robotics.</h1>
      <p class="hero-abstract">
        <strong>AlphaApollo</strong> is an open system for <strong>deep agentic reasoning</strong> across domains. It brings together foundation models, domain tools and skills, specialist models, and verifiable closed-loop workflows in one execution architecture. Workflows run through native runtimes or external agents such as Pi Coding Agent and Codex. Applications span scientific computation, GPU kernel optimization, virtual-cell perturbation modeling, and robotic manipulation. Every run captures structured trajectories, tool artifacts, and execution evidence for inspection, reproducible benchmarking (<a href="https://alphadiana.org/" target="_blank" rel="noopener">AlphaDiana</a>), and automated harness or model optimization (<a href="https://alphahebe.org/" target="_blank" rel="noopener">AlphaHebe</a>).
      </p>
      <div class="hero-actions">
        <a class="btn-primary" href="https://arxiv.org/abs/2510.06261" target="_blank" rel="noopener">Paper</a>
        <a class="btn-secondary" href="#results">Result</a>
        <a class="btn-secondary" href="https://github.com/tmlr-group/AlphaApollo" target="_blank" rel="noopener">GitHub</a>
        <a class="btn-secondary" href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/docs/README.md" target="_blank" rel="noopener">Documentation</a>
      </div>
      <div class="triad-bar" aria-label="Alpha research suite"><a class="triad-item is-active" href="https://alphaapollo.org/" target="_blank" rel="noopener"><div class="triad-top"><svg class="triad-logo" viewBox="50 148 1155 930" aria-hidden="true" focusable="false"><image href="/img/brand/red-a-logo.svg" width="1254" height="1254" /></svg><div><span class="triad-step">01 · Execute</span><strong class="triad-name">AlphaApollo</strong></div></div><span class="triad-desc">Deep agentic reasoning across domains</span></a><a class="triad-item" href="https://alphadiana.org/" target="_blank" rel="noopener"><div class="triad-top"><svg class="triad-logo" viewBox="198 168 905 890" aria-hidden="true" focusable="false"><image href="/img/brand/blue-arrow-logo.svg" width="1254" height="1254" /></svg><div><span class="triad-step">02 · Measure</span><strong class="triad-name">AlphaDiana</strong></div></div><span class="triad-desc">Verifiable benchmarking & trace analysis</span></a><a class="triad-item" href="https://alphahebe.org/" target="_blank" rel="noopener"><div class="triad-top"><svg class="triad-logo" viewBox="260 175 745 890" aria-hidden="true" focusable="false"><image href="/img/brand/green-h-logo.svg" width="1254" height="1254" /></svg><div><span class="triad-step">03 · Optimize</span><strong class="triad-name">AlphaHebe</strong></div></div><span class="triad-desc">Harness & model optimization from feedback</span></a></div>
    </div>
  </section>

  <section class="section" id="domains">
    <div class="container">
      <div class="sec-head">
        <span class="sec-index">01 · Domains</span>
        <h2>Cross-domain execution scope</h2>
        <p class="sec-lead">One verifiable closed-loop execution architecture applied across four scientific and engineering domains.</p>
      </div>
      <div class="table-wrap">
        <table class="acad-table">
          <thead><tr><th style="width:15%">Domain</th><th>What the agent works with</th><th style="width:20%">Start here</th></tr></thead>
          <tbody>
            <tr><td><strong>Math</strong></td><td>Problem statements, scientific computation tools (Python, CGAL, SageMath, Regina, MATLAB), and evaluators for construction and search tasks such as Circle Packing.</td><td class="link-cell"><a href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/examples/math/README.md" target="_blank" rel="noopener">Examples</a> · <a href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/docs/domains/math/results.md" target="_blank" rel="noopener">Results</a></td></tr>
            <tr><td><strong>Software</strong></td><td>A task workspace, file and command tools, and executable repair checks.</td><td class="link-cell"><a href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/examples/software/README.md" target="_blank" rel="noopener">Examples</a> · <a href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/docs/domains/software/results.md" target="_blank" rel="noopener">Results</a></td></tr>
            <tr><td><strong>Biology</strong></td><td>Public biological evidence, gene and pathway tools, and optional STATE perturbation models.</td><td class="link-cell"><a href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/examples/bio/README.md" target="_blank" rel="noopener">Examples</a> · <a href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/docs/domains/bio/results.md" target="_blank" rel="noopener">Results</a></td></tr>
            <tr><td><strong>Robotics</strong></td><td>Multi-view observations and dual-arm control in bounded episodes, combining single-view 3D perception, reusable manipulation skills, and VLA policies. RoboDojo is the primary benchmark.</td><td class="link-cell"><a href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/examples/robotics/README.md" target="_blank" rel="noopener">Examples</a> · <a href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/docs/domains/robotics/results.md" target="_blank" rel="noopener">Results</a></td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <section class="section section-tinted" id="results">
    <div class="container">
      <div class="sec-head">
        <span class="sec-index">02 · Benchmark results</span>
        <h2>Explore benchmark results across domains</h2>
        <p class="sec-lead">Select a domain to explore its reported results and evaluation conditions. The original paper covers math; the release reports cover all four domains.</p>
      </div>

      <div class="idiag-card">
        <div class="idiag-toolbar">
          <span class="idiag-label">Figure 1 · Domain results and evaluation protocols</span>
          <div class="idiag-hint"><span>Click a domain to highlight</span><button type="button" class="idiag-reset">Reset</button></div>
        </div>
        <div class="idiag-canvas">
          <div class="grid-4">
            <button type="button" class="dnode" data-default="true" data-detail-pane="pane-software"
              data-kicker="Software · FlashInfer-Bench (A100 40 GB)"
              data-title="GPU kernel optimization — average speedup 1.201× (best 1.232×)"
              data-desc="Qwen3.8-27B-FP8 across 3 tasks × 3 seeds through round 10. Apollo adds KernelWiki, NCU report skill, and NCU profiling. Note: archived runs used different inference budgets and hosts, and Apollo GEMM includes corrective attempts."
              data-meta="Tasks: Fused Add RMSNorm H2048 · GEMM N128 K2048 · GQA Paged Decoding"
              data-href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/docs/domains/software/results.md" data-href-label="Software report →">
              <span class="dnode-tag">Software</span>
              <span class="dnode-title">FlashInfer-Bench</span>
              <span class="dnode-sub">1.201× avg speedup vs. 1.056× (Pi) &amp; 1.009× (Direct)</span>
            </button>
            <button type="button" class="dnode" data-detail-pane="pane-bio"
              data-kicker="Biology · PerturbHD (150 tasks / cell line)"
              data-title="Virtual-cell perturbation — 35.29%–40.66% Recall@5%"
              data-desc="Completed 150/150 tasks per cell line across 3 official test splits. These scores compare the full DB-on workflow, including Pi candidate selection, frozen DB retrieval and STATE fusion, with STATE-only. Most of the advantage is already present in the fused initial ranking."
              data-meta="Cell lines: K562 · RPE1 · HepG2 · Jurkat (+3.99 to +6.76 pp vs. STATE-only)"
              data-href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/docs/domains/bio/results.md" data-href-label="Biology report →">
              <span class="dnode-tag">Biology</span>
              <span class="dnode-title">PerturbHD (4 cell lines)</span>
              <span class="dnode-sub">37.03% K562 · 39.79% RPE1 · 40.66% HepG2 · 35.29% Jurkat</span>
            </button>
            <button type="button" class="dnode" data-detail-pane="pane-robotics"
              data-kicker="Robotics · RoboDojo Fast-50 (l0–9)"
              data-title="Dual-arm manipulation — 5 tasks across 4 track dimensions"
              data-desc="Evaluates 5 RoboDojo tasks (4 rigid + 1 deformable cloth) over 50 episodes (l0–9). These results cover 5 of the benchmark’s 42 tasks. Layouts l0–9 were used during development; the full report includes paired checks on held-out layouts l10–19."
              data-meta="Tasks: T3 Generalization · T5 Long-Horizon · T6 Precision · T8 Cloth · T10 Memory"
              data-href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/docs/domains/robotics/results.md" data-href-label="Robotics report →">
              <span class="dnode-tag">Robotics</span>
              <span class="dnode-title">RoboDojo Fast-50</span>
              <span class="dnode-sub">Calibrated 7-tool relay + MoGe-2 + π0.5 + skills &amp; workflow</span>
            </button>
            <button type="button" class="dnode" data-detail-pane="pane-math"
              data-kicker="Math · ALE-Bench Lite (10 tasks)"
              data-title="Scientific computation and algorithmic search"
              data-desc="ALE-Bench Lite compares Direct, Pi, and Apollo + Pi on 10 heuristic optimization tasks using official private Performance."
              data-meta="Per-task scores and evaluation settings available in the Math report"
              data-href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/docs/domains/math/results.md" data-href-label="Math report →">
              <span class="dnode-tag">Math</span>
              <span class="dnode-title">ALE-Bench Lite</span>
              <span class="dnode-sub">Multi-tool scientific computation &amp; verified evaluators</span>
            </button>
          </div>

          <div data-pane-id="pane-software" class="metric-bars">
            <p class="sub-note">Avg / Best are equal-weight averages of the three task means / maxima across seeds. Bars show Avg speedup on a shared 0–1.3× scale.</p>
            <div class="mbar-row is-ours"><span class="mbar-name">AlphaApollo</span><div class="mbar-track"><div class="mbar-fill" style="width:92.38%"></div></div><span class="mbar-val">1.201× / 1.232×</span></div>
            <div class="mbar-row"><span class="mbar-name">Pi Coding Agent</span><div class="mbar-track"><div class="mbar-fill" style="width:81.23%"></div></div><span class="mbar-val">1.056× / 1.092×</span></div>
            <div class="mbar-row"><span class="mbar-name">Direct baseline</span><div class="mbar-track"><div class="mbar-fill" style="width:77.62%"></div></div><span class="mbar-val">1.009× / 1.045×</span></div>
          </div>
          <div data-pane-id="pane-bio" class="metric-bars" style="display:none;">
            <p class="sub-note">Recall@5%; mean ± sample SD across the three test-split means. Bars show mean recall on a shared 0–50% scale.</p>
            <div class="mbar-row is-ours"><span class="mbar-name">AlphaApollo (HepG2)</span><div class="mbar-track"><div class="mbar-fill" style="width:81.32%"></div></div><span class="mbar-val">40.66 ± 3.62%</span></div>
            <div class="mbar-row"><span class="mbar-name">STATE-only (HepG2)</span><div class="mbar-track"><div class="mbar-fill" style="width:68.14%"></div></div><span class="mbar-val">34.07 ± 3.57%</span></div>
            <div class="mbar-row"><span class="mbar-name">Pi + Qwen (HepG2)</span><div class="mbar-track"><div class="mbar-fill" style="width:23.44%"></div></div><span class="mbar-val">11.72 ± 0.73%</span></div>
          </div>
          <div data-pane-id="pane-robotics" class="metric-bars" style="display:none;">
            <p class="sub-note"><strong>Development (l0–9):</strong> 5 tasks × 10 layouts = 50 episodes per method.</p>
            <p class="sub-note"><strong>Held-out (l10–19):</strong> 50 unseen layouts; the full-system comparison includes 250 paired checks across five GPU classes. See the Robotics report for success rates and component ablations.</p>
          </div>
          <div data-pane-id="pane-math" class="metric-bars" style="display:none;">
            <p class="sub-note">10 heuristic optimization tasks, comparing Direct, Pi, and Apollo + Pi. Per-task Performance scores are available in the Math report and the overview below.</p>
          </div>
        </div>
        <div class="idiag-inspector">
          <div class="insp-body">
            <div class="insp-kicker"></div>
            <h3 class="insp-title"></h3>
            <p class="insp-desc"></p>
            <div class="insp-meta"></div>
          </div>
          <a class="insp-link" href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/docs/domains/software/results.md" target="_blank" rel="noopener">Full report →</a>
        </div>
      </div>

      <figure class="acad-figure" style="margin-top: 22px;">
        <div class="fig-frame">
          <button type="button" class="fig-zoom-btn" data-zoom-caption="Figure 1 (Full Chart). AlphaApollo cross-domain benchmark results across Math (ALE-Bench Lite), Software (FlashInfer-Bench), Biology (PerturbHD Recall@5%), and Robotics (RoboDojo Fast-50).">
            ${resultsChart}
            <span class="zoom-badge">Enlarge full chart ⤢</span>
          </button>
        </div>
        <figcaption>
          <strong>Full benchmark overview.</strong> Click to enlarge. Full reports: <a href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/docs/domains/math/results.md" target="_blank" rel="noopener">Math</a> · <a href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/docs/domains/software/results.md" target="_blank" rel="noopener">Software</a> · <a href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/docs/domains/bio/results.md" target="_blank" rel="noopener">Biology</a> · <a href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/docs/domains/robotics/results.md" target="_blank" rel="noopener">Robotics</a>.
        </figcaption>
      </figure>
    </div>
  </section>

  <section class="section" id="architecture">
    <div class="container">
      <div class="sec-head">
        <span class="sec-index">03 · Interactive architecture</span>
        <h2>How AlphaApollo runs</h2>
        <p class="sec-lead">Click any stage or layer in the interactive architecture diagram below to inspect its contract, entrypoints, and connected interfaces.</p>
      </div>

      <div class="idiag-card">
        <div class="idiag-toolbar">
          <span class="idiag-label">Figure 2 · AlphaApollo execution architecture</span>
          <div class="idiag-hint"><span>Entry points: alpha-workflow CLI · Python API · Workbench</span><button type="button" class="idiag-reset">Show all</button></div>
        </div>
        <div class="idiag-canvas">
          <div class="flow-3col">
            <div class="dgroup">
              <div class="dgroup-title"><span>1 · Compose</span></div>
              <div class="stack-v">
                <button type="button" class="dnode"
                  data-kicker="Stage 1 · Compose"
                  data-title="Task and domain specification"
                  data-desc="Binds domain problem statements, workspaces, and evaluators across Math, Software, Biology, and Robotics."
                  data-meta="Entry points: alpha-workflow CLI · execute_problem() · Workbench"
                  data-href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/alphaapollo/workflows/README.md" data-href-label="Workflow reference →">
                  <span class="dnode-tag">Input</span>
                  <span class="dnode-title">Task and domain</span>
                  <span class="dnode-sub">Math · Software · Biology · Robotics</span>
                </button>
                <button type="button" class="dnode"
                  data-kicker="Stage 1 · Compose"
                  data-title="WorkflowConfig &amp; RunConfig"
                  data-desc="WorkflowConfig defines roles, agent and verifier steps, and routes; RunConfig binds them to models, tools, inputs, budgets, and output storage."
                  data-meta="Python API: alphaapollo/execution.py"
                  data-href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/alphaapollo/execution.py" data-href-label="Execution API →">
                  <span class="dnode-tag">Config</span>
                  <span class="dnode-title">Config</span>
                  <span class="dnode-sub">Workflow &amp; budget · Models &amp; tools</span>
                </button>
              </div>
            </div>

            <div class="darrow" aria-hidden="true">→</div>

            <div class="dgroup">
              <div class="dgroup-title"><span>2 · Execution loop</span><span>Multi-turn refinement</span></div>
              <div class="grid-3">
                <button type="button" class="dnode" data-default="true"
                  data-kicker="Stage 2a · Execution loop"
                  data-title="Agent runtime"
                  data-desc="The native runtime runs each role turn by turn and routes tool calls through configured tool grants. External agents such as Pi Coding Agent and Codex can run the loop instead."
                  data-meta="Native Agent · Codex · Pi Coding Agent · Sandboxed workspace"
                  data-href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/docs/guides/reasoning/runtime-and-workflows.md" data-href-label="Runtime &amp; workflows →">
                  <span class="dnode-tag">2a</span>
                  <span class="dnode-title">Agent runtime</span>
                  <span class="dnode-sub">Native Agent · Codex · Pi Coding Agent · Sandboxed workspace</span>
                </button>
                <button type="button" class="dnode"
                  data-kicker="Stage 2b · Execution loop"
                  data-title="Domain layer"
                  data-desc="Provides domain-specific tools, reusable skills, and specialist models (e.g., CGAL/SageMath, NCU profiling, STATE perturbation models, MoGe-2 &amp; π0.5 VLA)."
                  data-meta="Tools &amp; skills · Specialist models"
                  data-href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/examples/README.md" data-href-label="Example catalog →">
                  <span class="dnode-tag">2b</span>
                  <span class="dnode-title">Domain layer</span>
                  <span class="dnode-sub">Tools &amp; skills · Specialist models</span>
                </button>
                <button type="button" class="dnode"
                  data-kicker="Stage 2c · Execution loop"
                  data-title="Verify and control"
                  data-desc="Feedback can route a candidate to revision, a deterministic checker can certify it, and selection policies pick the final output."
                  data-meta="Checkers &amp; feedback · Closed-loop handoff"
                  data-href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/alphaapollo/reasoning/README.md" data-href-label="Reasoning contract →">
                  <span class="dnode-tag">2c</span>
                  <span class="dnode-title">Verify and control</span>
                  <span class="dnode-sub">Checkers &amp; feedback · Closed-loop handoff</span>
                </button>
              </div>
              <div class="dloop-bar">↺ Multi-turn refinement loop (Candidate → Check → Revise or select)</div>
              <div style="margin-top:10px;">
                <button type="button" class="dnode"
                  data-kicker="Shared foundation"
                  data-title="AlphaCore runtime contracts"
                  data-desc="Shared model adapters, sandboxed tool execution, memory, and runtime contracts. Ships alpha-workflow / alpha CLI (alphacore-cli) and browser Workbench (alphacore-gui)."
                  data-meta="Needed for every run"
                  data-href="https://github.com/tmlr-group/AlphaCore" data-href-label="AlphaCore repo →">
                  <span class="dnode-tag">Foundation</span>
                  <span class="dnode-title">AlphaCore</span>
                  <span class="dnode-sub">Model adapters · Tool sandbox · Memory · Runtime contracts</span>
                </button>
              </div>
            </div>

            <div class="darrow" aria-hidden="true">→</div>

            <div class="dgroup">
              <div class="dgroup-title"><span>3 · Record and evolve</span></div>
              <div class="stack-v">
                <button type="button" class="dnode"
                  data-kicker="Stage 3 · Record"
                  data-title="Trajectories and checkpoints"
                  data-desc="Results, trajectories, and step checkpoints are written to the run directory for inspection, resume, replay, and export."
                  data-meta="Results · Artifacts · Replay"
                  data-href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/examples/basic/replay/README.md" data-href-label="Replay a run →">
                  <span class="dnode-tag">Artifacts</span>
                  <span class="dnode-title">Trajectories</span>
                  <span class="dnode-sub">Results · Artifacts · Replay</span>
                </button>
                <button type="button" class="dnode"
                  data-kicker="Downstream · Measurement"
                  data-title="AlphaDiana benchmarking"
                  data-desc="Consumes recorded trajectories and answers for scored benchmark evaluation with private reference answers kept on the grading side."
                  data-meta="Benchmarking &amp; grading"
                  data-href="https://alphadiana.org/" data-href-label="AlphaDiana →">
                  <span class="dnode-tag">Measure</span>
                  <span class="dnode-title">AlphaDiana</span>
                  <span class="dnode-sub">Benchmarking &amp; grading</span>
                </button>
                <button type="button" class="dnode"
                  data-kicker="Downstream · Optimization"
                  data-title="AlphaHebe optimization"
                  data-desc="Uses execution feedback and trajectories for automated harness search (prompt/workflow optimization) and model training."
                  data-meta="Harness &amp; model optimization"
                  data-href="https://alphahebe.org/" data-href-label="AlphaHebe →">
                  <span class="dnode-tag">Optimize</span>
                  <span class="dnode-title">AlphaHebe</span>
                  <span class="dnode-sub">Harness &amp; model optimization</span>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div class="idiag-inspector">
          <div class="insp-body">
            <div class="insp-kicker"></div>
            <h3 class="insp-title"></h3>
            <p class="insp-desc"></p>
            <div class="insp-meta"></div>
          </div>
          <a class="insp-link" href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/docs/architecture/interfaces.md" target="_blank" rel="noopener">Documentation →</a>
        </div>
      </div>

      <p class="sub-note">See <a href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/docs/architecture/interfaces.md" target="_blank" rel="noopener">cross-repository interfaces</a> and the <a href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/docs/architecture/layout.md" target="_blank" rel="noopener">implementation map</a> for full details.</p>
    </div>
  </section>

  <section class="section section-tinted" id="quickstart">
    <div class="container">
      <div class="sec-head">
        <span class="sec-index">04 · Quick start</span>
        <h2>Installation and repository layout</h2>
        <p class="sec-lead">AlphaApollo uses Conda with <strong>Python 3.10+</strong> (3.12 shown below) and the AlphaCore runtime.</p>
      </div>
      <div class="code-shell">
        <div class="code-header">
          <div class="code-tabs" role="tablist">
            <button type="button" class="code-tab is-active" data-tab="install">Install (Conda + pip)</button>
            <button type="button" class="code-tab" data-tab="layout">Repository layout</button>
          </div>
          <button type="button" class="copy-btn">Copy</button>
        </div>
        <pre class="code-pane is-active" data-pane="install"><code>conda create -n alphaapollo python=3.12 pip -y
conda activate alphaapollo

git clone https://github.com/tmlr-group/AlphaApollo.git
cd AlphaApollo
python -m pip install --upgrade pip
python -m pip install \\
  &quot;alphacore[memory] @ git+https://github.com/tmlr-group/AlphaCore.git&quot; \\
  &quot;alphacore-cli @ git+https://github.com/tmlr-group/AlphaCore.git#subdirectory=alphacore/interfaces/cli&quot;
python -m pip install -e &quot;.[cli]&quot;</code></pre>
        <pre class="code-pane" data-pane="layout"><code>.
├── alphaapollo/     Python package: workflows, reasoning, tools, domains, records, configs
├── examples/        Runnable recipes: basic, math, software, bio, robotics, integrations
├── docs/            Installation, guides, architecture, and domain settings
├── tests/           Unit, contract, and integration tests
├── scripts/         Developer checks (package, wheel, workbench) and domain helpers
├── install/         Optional virtual-environment setup script
├── third_party/     Pinned upstream submodules (OpenPI, VLA evaluation harness)
├── .agents/         Development skills for coding agents
└── pyproject.toml   Package metadata, dependencies, and extras</code></pre>
      </div>
      <p class="sub-note">See the <a href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/docs/INSTALL.md" target="_blank" rel="noopener">Installation guide</a> for optional profiles (AlphaDiana, Workbench, AlphaHebe) and the <a href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/docs/guides/quickstart.md" target="_blank" rel="noopener">Quickstart guide</a> for your first run.</p>
    </div>
  </section>

  <section class="section" id="citation">
    <div class="container">
      <div class="sec-head">
        <span class="sec-index">05 · Documentation, safety, and citation</span>
        <h2>Resources and references</h2>
      </div>
      <div class="two-col-grid">
        <div class="info-card">
          <h3>Documentation index</h3>
          <ul class="clean-links">
            <li><a href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/docs/INSTALL.md" target="_blank" rel="noopener">Installation</a> and <a href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/docs/guides/quickstart.md" target="_blank" rel="noopener">Quickstart</a></li>
            <li><a href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/docs/README.md" target="_blank" rel="noopener">Documentation index</a> and <a href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/examples/README.md" target="_blank" rel="noopener">example catalog</a></li>
            <li><a href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/docs/guides/environments/alpha-workbench.md" target="_blank" rel="noopener">Workbench</a> and <a href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/docs/guides/environments/mac-local-development.md" target="_blank" rel="noopener">local model setup</a></li>
            <li><a href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/CONTRIBUTING.md" target="_blank" rel="noopener">Contributing</a>, <a href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/docs/DEVELOPMENT.md" target="_blank" rel="noopener">development guide</a>, and <a href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/tests/README.md" target="_blank" rel="noopener">test map</a></li>
            <li><a href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/CHANGELOG.md" target="_blank" rel="noopener">Changelog</a>, <a href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/SAFETY.md" target="_blank" rel="noopener">safety &amp; disclaimer</a>, and <a href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/SECURITY.md" target="_blank" rel="noopener">security policy</a></li>
          </ul>
        </div>
        <div class="info-card">
          <h3>Safety and license</h3>
          <p>AlphaApollo is experimental research software that can execute model-generated code, shell commands, external agents, and domain tools. Review <a href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/SAFETY.md" target="_blank" rel="noopener">SAFETY.md</a> (<a href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/SAFETY_zh.md" target="_blank" rel="noopener">中文</a>) before running untrusted workloads, and report security issues via <a href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/SECURITY.md" target="_blank" rel="noopener">SECURITY.md</a>.</p>
          <p style="margin-top:12px;">Released under the <a href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/LICENSE" target="_blank" rel="noopener">Apache 2.0 license</a>. Third-party attributions are in <a href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/NOTICE.txt" target="_blank" rel="noopener">NOTICE.txt</a>.</p>
        </div>
      </div>
      <div class="citation-card">
        <div class="citation-head">
          <div><span class="cit-badge">arXiv:2510.06261 · 2025</span><h3>AlphaApollo: A System for Deep Agentic Reasoning</h3></div>
          <button type="button" class="copy-btn-light" data-copy-text="@article{zhou2025alphaapollo,
  title   = {{AlphaApollo}: A System for Deep Agentic Reasoning},
  author  = {Zhou, Zhanke and Cao, Chentao and Feng, Xiao and Li, Xuan and Li, Zongze and Lu, Xiangyu and Yao, Jiangchao and Huang, Weikai and Cheng, Tian and Zhang, Jianghangfan and Jiang, Tangyu and Xu, Linrui and Zheng, Yiming and Miranda, Brando and Liu, Tongliang and Koyejo, Sanmi and Sugiyama, Masashi and Han, Bo},
  journal = {arXiv preprint arXiv:2510.06261},
  year    = {2025}
}">Copy BibTeX</button>
        </div>
        <pre class="bibtex-pre"><code>@article{zhou2025alphaapollo,
  title   = {{AlphaApollo}: A System for Deep Agentic Reasoning},
  author  = {Zhou, Zhanke and Cao, Chentao and Feng, Xiao and Li, Xuan and Li, Zongze and Lu, Xiangyu and Yao, Jiangchao and Huang, Weikai and Cheng, Tian and Zhang, Jianghangfan and Jiang, Tangyu and Xu, Linrui and Zheng, Yiming and Miranda, Brando and Liu, Tongliang and Koyejo, Sanmi and Sugiyama, Masashi and Han, Bo},
  journal = {arXiv preprint arXiv:2510.06261},
  year    = {2025}
}</code></pre>
      </div>
    </div>
  </section>

  <footer class="site-footer">
    <div class="container footer-inner">
      <div class="footer-suite"><span class="footer-label">Alpha research suite:</span><strong>AlphaApollo</strong><a href="https://alphadiana.org/" target="_blank" rel="noopener">AlphaDiana</a><a href="https://alphahebe.org/" target="_blank" rel="noopener">AlphaHebe</a></div>
      <div class="footer-links"><a href="https://github.com/tmlr-group/AlphaApollo" target="_blank" rel="noopener">GitHub</a><a href="https://github.com/tmlr-group/AlphaApollo/blob/72dbffb57691400cc32deb69c01210b500a4121a/docs/README.md" target="_blank" rel="noopener">Documentation</a><a href="https://arxiv.org/abs/2510.06261" target="_blank" rel="noopener">Paper</a><a href="#top">Back to top ↑</a></div>
    </div>
  </footer>

  <div class="toast-host" id="toast-host" aria-live="polite"></div>
  <dialog class="zoom-dialog" id="fig-dialog" aria-label="Expanded research figure">
    <div class="dialog-top"><button type="button" class="dialog-close" id="fig-dialog-close">Close ×</button></div>
    <div class="dialog-chart" id="fig-dialog-chart" tabindex="0" role="region" aria-label="Scrollable benchmark chart"></div>
    <p class="dialog-cap" id="fig-dialog-cap"></p>
  </dialog>`;
export default markup;
