(function () {
  "use strict";

  var $ = function (q, root) { return (root || document).querySelector(q); };
  var $$ = function (q, root) { return Array.prototype.slice.call((root || document).querySelectorAll(q)); };
  var root = document.documentElement;
  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(pointer: fine)").matches;

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function hash(n) {
    var x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  }

  /* --------------------------------------------------------------------------
   * DATA: CASE STUDIES & TOOLS (100% grounded in CV & existing portfolio)
   * ------------------------------------------------------------------------*/
  var PROJECTS = [
    {
      id: "variant-calling",
      title: "Variant calling workflow",
      org: "ICE Cloud · C-DAC Pune",
      cat: "workflows",
      span: 7,
      art: "dna",
      k: "From raw sequencing reads to clinically annotated variants, reproducibly.",
      c: "#22d3ee",
      t: "flow",
      n: ["FastQC", ["fastp", "Trim Galore"], "BWA", "SAMtools", "GATK", "bcftools", ["VEP", "SnpEff"]],
      nodeDocs: {
        "FastQC": "Evaluates raw FASTQ base quality, GC bias, and adapter contamination across paired-end samples.",
        "fastp": "Ultra-fast read trimming, quality filtering, and per-sample HTML/JSON QC reporting.",
        "Trim Galore": "Optional adapter and quality trimming profile for legacy or targeted NGS capture kits.",
        "BWA": "BWA-MEM reference genome alignment producing coordinate-sorted genomic mappings.",
        "SAMtools": "BAM sorting, indexing, duplicate marking, and alignment depth statistics.",
        "GATK": "HaplotypeCaller and Best Practices base quality recalibration for SNVs and indels.",
        "bcftools": "Variant normalisation, quality filtering, and multi-sample VCF manipulation.",
        "VEP": "Ensembl Variant Effect Predictor for transcript consequence and functional impact annotation.",
        "SnpEff": "Fast parallel genetic variant annotation and effect prediction across gene models."
      },
      p: "Getting from raw NGS reads to interpretable clinical variants requires chaining many tools in the exact right sequence, reliably across cohorts.",
      o: "Automate quality control, adapter preprocessing, reference alignment, variant calling, filtering, and functional annotation inside a single reproducible Nextflow DSL2 workflow.",
      m: "Architected and maintained the containerised genomics and variant calling pipeline for C-DAC’s ICE Cloud platform with SLURM, Docker, and Apptainer execution profiles.",
      r: "Production-ready DSL2 module graph supporting local, Docker, and HPC/SLURM deployments with full DAG, trace, and timeline telemetry.",
      tags: ["Nextflow DSL2", "FastQC", "fastp", "Trim Galore", "BWA", "SAMtools", "GATK", "bcftools", "VEP", "SnpEff", "Apptainer"]
    },
    {
      id: "adaptive-md",
      title: "Adaptive molecular dynamics",
      org: "HPC / SLURM · C-DAC Pune",
      cat: "md",
      span: 5,
      art: "md",
      k: "Iterative molecular simulation loops that decide where to sample next.",
      c: "#2dd4bf",
      t: "cycle",
      n: ["Parallel simulations", "Trajectory preprocessing", "Trajectory aggregation", "Dimensionality reduction", "New simulation seeds"],
      nodeDocs: {
        "Parallel simulations": "Dispatches independent GROMACS MD trajectories concurrently across SLURM compute nodes.",
        "Trajectory preprocessing": "Strips solvent, centres protein complexes, and formats trajectories using AmberTools/cpptraj.",
        "Trajectory aggregation": "Unifies conformational frames from all parallel walkers via MDAnalysis pipelines.",
        "Dimensionality reduction": "Projects collective variables into low-dimensional kinetic space using PyEMMA MSM/TICA.",
        "New simulation seeds": "Identifies under-sampled conformational basins and spawns the next generation of starting structures."
      },
      p: "Standard unbiased molecular dynamics often stalls inside deep local energy minima instead of exploring rare conformational transitions.",
      o: "Automate iterative adaptive sampling cycles: generate parallel simulations, preprocess and aggregate trajectories, reduce dimensions, and extract new starting seeds.",
      m: "Built the end-to-end Nextflow DSL2 workflow integrating GROMACS, AmberTools/cpptraj, PyEMMA, and MDAnalysis with parallel SLURM execution.",
      r: "Automated multi-round adaptive sampling across HPC nodes without manual trajectory hand-offs.",
      tags: ["Nextflow DSL2", "GROMACS", "AmberTools", "cpptraj", "PyEMMA", "MDAnalysis", "SLURM"]
    },
    {
      id: "rnaseq",
      title: "RNA-seq differential expression",
      org: "ICE Cloud · C-DAC Pune",
      cat: "workflows",
      span: 4,
      art: "rna",
      k: "Consistent transcript quantification from raw reads to statistical contrast.",
      c: "#38bdf8",
      t: "flow",
      n: ["Read QC", "Preprocessing", "STAR", "featureCounts", "DESeq2"],
      nodeDocs: {
        "Read QC": "Automated FastQC and MultiQC diagnostics verifying read integrity and rRNA content.",
        "Preprocessing": "Adapter removal and low-quality tail trimming prior to splice-aware alignment.",
        "STAR": "Ultrafast splice-junction-aware RNA alignment against annotated reference transcriptomes.",
        "featureCounts": "Read summarization assigning uniquely mapped fragments to genomic exons and genes.",
        "DESeq2": "Negative-binomial dispersion estimation and differential expression statistics across conditions."
      },
      p: "Transcriptomic studies break down when alignment parameters, strandedness, or quantification counts drift between runs.",
      o: "Standardise read QC, trimming, splice-aware alignment, gene quantification, and differential expression testing in one containerised flow.",
      m: "Developed and verified the RNA-seq DSL2 workflow for ICE Cloud execution.",
      r: "Reproducible gene-count matrices and differential expression outputs across local and cluster profiles.",
      tags: ["Nextflow DSL2", "STAR", "featureCounts", "DESeq2", "MultiQC", "Docker"]
    },
    {
      id: "metagenomics-mag",
      title: "Metagenomics & MAG recovery",
      org: "ICE Cloud · C-DAC Pune",
      cat: "workflows",
      span: 4,
      art: "meta",
      k: "De novo assembly, genome binning, and quality control for complex microbiomes.",
      c: "#60a5fa",
      t: "flow",
      n: ["Reads", "Processing", "Assembly", "Binning", "Quality check", "Downstream"],
      nodeDocs: {
        "Reads": "Ingests shotgun metagenomic paired-end libraries from environmental or host samples.",
        "Processing": "Decontamination and quality filtering to reduce sequencing noise before assembly.",
        "Assembly": "De novo contig reconstruction using MEGAHIT and SPAdes metagenomic assemblers.",
        "Binning": "Clusters assembled scaffolds into Metagenome-Assembled Genomes (MAGs) by coverage and tetranucleotide signatures.",
        "Quality check": "Evaluates bin completeness, contamination, and taxonomy via CheckM and GTDB-Tk.",
        "Downstream": "Functional gene calling and annotation with Prokka for microbial community interpretation."
      },
      p: "Recovering high-quality microbial genomes from mixed environmental communities demands chaining memory-heavy assembly, binning, and completeness checks.",
      o: "Process shotgun metagenomes through assembly, binning, CheckM/GTDB-Tk quality vetting, and downstream functional annotation.",
      m: "Developed the containerised Nextflow DSL2 metagenomics and MAG recovery workflows.",
      r: "Portable end-to-end MAG curation supporting heterogeneous compute profiles.",
      tags: ["Nextflow DSL2", "MEGAHIT", "SPAdes", "CheckM", "GTDB-Tk", "Prokka", "Apptainer"]
    },
    {
      id: "proteinfold",
      title: "ProteinFold workflows",
      org: "Structural Biology · C-DAC",
      cat: "md",
      span: 4,
      art: "prot",
      k: "Automated, reproducible protein structure prediction on GPU/HPC.",
      c: "#5eead4",
      t: "wave",
      n: ["Sequence", "Structure prediction", "Protein analysis"],
      nodeDocs: {
        "Sequence": "Validates FASTA inputs and prepares MSA/template database staging.",
        "Structure prediction": "Runs containerised AlphaFold 2 inference across GPU-enabled compute nodes.",
        "Protein analysis": "Collects pLDDT confidence metrics, predicted structures, and downstream structural outputs."
      },
      p: "Protein folding stacks require heavy GPU libraries, reference databases, and strict environment versions that are brittle to configure manually.",
      o: "Deliver automated, containerised structure prediction and post-prediction computational protein analysis.",
      m: "Contributed to the ProteinFold Nextflow workflows and container packaging.",
      r: "Consistent structure prediction execution packaged for reproducible cluster runs.",
      tags: ["AlphaFold 2", "Nextflow DSL2", "GPU Computing", "Containers"]
    },
    {
      id: "variant-viz",
      title: "Interactive variant platform",
      org: "Clinical Genomics · PDxNucleus",
      cat: "clinical",
      span: 6,
      art: "viz",
      k: "Dynamic interactive exploration and ACMG/AMP interpretation of genomic variants.",
      c: "#60a5fa",
      t: "flow",
      n: ["Annotated VCFs", "Plotly views", "Clinical triage"],
      nodeDocs: {
        "Annotated VCFs": "Parses VEP and ANNOVAR annotated germline and tumor-normal somatic variant tables.",
        "Plotly views": "Renders interactive allele-frequency scatter, coverage, and gene-level visualisations.",
        "Clinical triage": "Streamlines candidate biomarker filtering and ACMG/AMP interpretation for analysts."
      },
      p: "Flat VCF and TSV annotation tables slow down clinical variant review and obscure cohort-level mutation patterns.",
      o: "Provide a dynamic, interactive web visualiser for filtering, comparing, and interpreting genomic variants.",
      m: "Designed and developed the interactive variant visualisation platform using Python and Plotly at PDxNucleus.",
      r: "Accelerated clinical review across germline and somatic cancer genomics cohorts.",
      tags: ["Python", "Plotly", "ACMG/AMP", "VEP", "ANNOVAR", "Cancer Genomics"]
    },
    {
      id: "niot-portal",
      title: "Marine Microbial Portal, NIOT",
      org: "NIOT Chennai · via C-DAC",
      cat: "workflows",
      span: 6,
      art: "sea",
      k: "Adapting and deploying three microbial analysis pipelines into production.",
      c: "#38bdf8",
      t: "flow",
      n: [["Microbial pipeline 1", "Microbial pipeline 2", "Microbial pipeline 3"], "NIOT Portal"],
      nodeDocs: {
        "Microbial pipeline 1": "Adapted taxonomic and sequence QC workflow tuned for marine microbial datasets.",
        "Microbial pipeline 2": "Modified genome assembly and profiling pipeline aligned with portal schemas.",
        "Microbial pipeline 3": "Standardised downstream comparative microbial analysis workflow.",
        "NIOT Portal": "Integrated backend execution powering the Marine Microbial Information Portal for NIOT Chennai."
      },
      p: "Public marine microbial portals need resilient, portal-compatible analysis workflows running behind web submissions.",
      o: "Modify, containerise, and deploy microbial analysis workflows tailored to NIOT Chennai’s portal requirements.",
      m: "Adapted and deployed 3 production microbial analysis pipelines.",
      r: "3 microbial analysis pipelines modified and deployed for NIOT Chennai.",
      tags: ["Pipeline Deployment", "Microbial Genomics", "Nextflow", "Linux/HPC"]
    },
    {
      id: "amplicon",
      title: "Amplicon community profiling",
      org: "ICE Cloud · C-DAC Pune",
      cat: "workflows",
      span: 5,
      art: "amp",
      k: "Automated 16S/ITS read QC, classification, and taxonomic profiling.",
      c: "#22d3ee",
      t: "flow",
      n: ["Reads", "Read QC", "Preprocessing", "Taxonomic classification", "Community profiling"],
      nodeDocs: {
        "Reads": "Paired-end or single-end marker gene amplicon sequencing reads.",
        "Read QC": "Base quality and primer-check inspection across multiplexed samples.",
        "Preprocessing": "Denoising, chimera filtering, and amplicon sequence variant construction.",
        "Taxonomic classification": "Reference database assignment using QIIME 2 and Kraken2.",
        "Community profiling": "Alpha/beta diversity indices and relative abundance visual profiles."
      },
      p: "Taxonomic abundance estimates shift dramatically if denoising and primer trimming steps vary across batches.",
      o: "Automate read QC, preprocessing, taxonomic classification, and microbial community profiling.",
      m: "Built containerised Nextflow amplicon workflows for reproducible microbiome analysis.",
      r: "Consistent taxonomic abundance outputs across multi-sample amplicon cohorts.",
      tags: ["Nextflow DSL2", "QIIME 2", "Kraken2", "Containers"]
    },
    {
      id: "bedify",
      title: "Bedify workflow utility",
      org: "Internal Engineering · PDxNucleus",
      cat: "clinical",
      span: 7,
      art: "bed",
      k: "Purpose-built internal utility accelerating routine BED/genomic interval operations.",
      c: "#2dd4bf",
      t: "flow",
      n: ["Genomic intervals", "Bedify engine", "Validated BED output"],
      nodeDocs: {
        "Genomic intervals": "Ingests heterogeneous target capture regions, coordinate tables, and assay panel files.",
        "Bedify engine": "Normalises chromosome naming, merges intervals, and validates formats for downstream callers.",
        "Validated BED output": "Produces clean, pipeline-ready BED targets for GATK, Parabricks, and CNVkit."
      },
      p: "Day-to-day clinical bioinformatics projects spend recurring engineering time cleaning, formatting, and validating target BED files.",
      o: "Streamline routine genomic interval preparation for daily NGS production pipelines.",
      m: "Designed and built Bedify as an internal engineering utility at PDxNucleus.",
      r: "Eliminated repetitive manual interval formatting across daily clinical NGS runs.",
      tags: ["Python", "Genomic Intervals", "NGS Tooling", "PDxNucleus"]
    }
  ];

  var SKILLS = {
    "Workflow engineering": [
      "Nextflow DSL2", "nf-core", "Groovy", "Processes & channels",
      "Modules & subworkflows", "DAG, report, timeline & trace",
      "Reproducible workflows", "Scalable workflow deployment"
    ],
    "Bioinformatics": [
      "NGS data analysis", "Genomics", "Transcriptomics", "Metagenomics",
      "Amplicon analysis", "Variant analysis", "CNV analysis", "GATK Best Practices",
      "GATK", "DeepVariant", "NVIDIA Clara Parabricks", "BWA", "minimap2",
      "Bowtie", "SAMtools", "bcftools", "VCFtools", "Strelka", "CNVkit",
      "Exomiser", "VEP", "ANNOVAR", "SnpEff", "IGV", "FastQC", "fastp",
      "Trim Galore", "Trimmomatic", "BamQC", "bcl2fastq", "Seqtk", "MultiQC",
      "STAR", "RSEM", "featureCounts", "DESeq2", "QIIME 2", "Kraken2",
      "MEGAHIT", "SPAdes", "CheckM", "GTDB-Tk", "Prokka"
    ],
    "Programming": [
      "Python", "R", "C", "Bash scripting", "Groovy", "SQL",
      "Git & version control", "Plotly", "Machine learning",
      "Deep learning", "Data visualization", "Debugging"
    ],
    "HPC and cloud": [
      "SLURM", "Job scheduling", "Resource management", "Parallel computing",
      "GPU computing", "AWS", "ICE Cloud", "VCM / iDRAC management",
      "Cloud-native workflows", "screen"
    ],
    "Containers & infrastructure": [
      "Docker", "Singularity / Apptainer", "Kubernetes", "k0s", "kubectl",
      "containerd", "Kata Containers", "Conda / Mamba", "Infrastructure automation"
    ],
    "Molecular dynamics": [
      "GROMACS", "AmberTools / cpptraj", "PyEMMA", "MDAnalysis", "Adaptive sampling"
    ],
    "Structural biology": [
      "Protein structure prediction", "AlphaFold 2", "ProteinFold workflows"
    ]
  };

  /* --------------------------------------------------------------------------
   * TOAST HELPER
   * ------------------------------------------------------------------------*/
  var toastEl = $("#toast");
  var toastTimer;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.hidden = true;
    }, 2400);
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(label || "Copied to clipboard");
      }).catch(function () {
        fallbackCopy(text, label);
      });
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(label || "Copied to clipboard");
    } catch (e) {
      showToast("Copy unavailable");
    }
    document.body.removeChild(ta);
  }

  /* --------------------------------------------------------------------------
   * THEME PALETTE & TOGGLE
   * ------------------------------------------------------------------------*/
  var themeBtn = $("#theme-toggle");
  var themeLabel = $("#theme-label");
  var themeCols = {};

  function readPalette() {
    var cs = getComputedStyle(root);
    var isDark = root.getAttribute("data-theme") !== "light";
    themeCols = {
      dark: isDark,
      l: isDark ? 62 : 40,
      text: cs.getPropertyValue("--text").trim() || "#edf3f8",
      muted: cs.getPropertyValue("--muted").trim() || "#8ea3b8",
      c1: cs.getPropertyValue("--accent-1").trim() || "#22d3ee",
      c2: cs.getPropertyValue("--accent-2").trim() || "#2dd4bf",
      c3: cs.getPropertyValue("--accent-3").trim() || "#60a5fa",
      bg: cs.getPropertyValue("--bg").trim() || "#05080d"
    };
  }

  var onThemeCallbacks = [];
  function applyTheme(t) {
    root.setAttribute("data-theme", t);
    root.style.colorScheme = t;
    if (themeLabel) themeLabel.textContent = t === "dark" ? "light" : "dark";
    if (themeBtn) themeBtn.setAttribute("aria-pressed", String(t === "light"));
    readPalette();
    onThemeCallbacks.forEach(function (fn) { fn(); });
  }

  var initialTheme = root.getAttribute("data-theme") === "light" ? "light" : "dark";
  applyTheme(initialTheme);

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try { localStorage.setItem("sb-theme", next); } catch (e) {}
      showToast("Switched to " + next + " theme");
    });
  }

  /* --------------------------------------------------------------------------
   * SVG ARTWORK & INTERACTIVE PIPELINE DAG GENERATORS
   * ------------------------------------------------------------------------*/
  function renderArt(p, big) {
    var s = "";
    var i, j, x, y;
    var K = ["var(--c)", "var(--accent-2)", "var(--accent-3)", "var(--accent-1)", "var(--muted)"];
    var dl = function (n) { return ' style="animation-delay:' + (hash(n) * 2.8).toFixed(1) + 's"'; };

    var builders = {
      dna: function () {
        for (x = 12; x <= 348; x += 9) {
          var isSnp = x === 174;
          var y1 = 75 + Math.sin(x * 0.045) * 30;
          var y2 = 75 - Math.sin(x * 0.045) * 30;
          s += '<line x1="' + x + '" y1="' + y1.toFixed(1) + '" x2="' + x + '" y2="' + y2.toFixed(1) + '" stroke="' + (isSnp ? "var(--accent-2)" : "var(--c)") + '" stroke-opacity="' + (isSnp ? 1 : 0.35) + '" stroke-width="' + (isSnp ? 3 : 1.1) + '"/>';
        }
        [1, -1].forEach(function (d) {
          var q = "";
          for (x = 0; x <= 360; x += 6) q += x + "," + (75 + d * Math.sin(x * 0.045) * 30).toFixed(1) + " ";
          s += '<polyline points="' + q + '" fill="none" stroke="var(--c)" stroke-width="2.4"/>';
        });
        s += '<circle class="tw" cx="174" cy="75" r="18" fill="none" stroke="var(--accent-2)" stroke-width="1.6"/><text x="198" y="45">SNV LOCUS</text>';
      },
      rna: function () {
        for (i = 0; i < 8; i++) {
          for (j = 0; j < 22; j++) {
            var up = (j > 10 && i < 4) || (j <= 10 && i >= 4);
            var op = (0.14 + 0.72 * hash(i * 31 + j) * (up ? 1 : 0.36)).toFixed(2);
            s += '<rect class="tw" x="' + (15 + j * 15) + '" y="' + (15 + i * 15) + '" width="12.5" height="12.5" rx="2.5" fill="var(--c)" fill-opacity="' + op + '"' + dl(i + j * 3) + '/>';
          }
        }
      },
      meta: function () {
        [[78, 62, 0], [186, 94, 1], [284, 52, 2], [148, 32, 3]].forEach(function (c, n) {
          s += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="38" fill="none" stroke="' + K[c[2]] + '" stroke-opacity="0.45" stroke-dasharray="3 4"/>';
          for (i = 0; i < 9; i++) {
            var a = hash(i + n * 9) * 6.283;
            var d = hash(i * 3 + n) * 28;
            s += '<circle class="tw" cx="' + (c[0] + Math.cos(a) * d).toFixed(0) + '" cy="' + (c[1] + Math.sin(a) * d).toFixed(0) + '" r="' + (2.8 + hash(i + n) * 4).toFixed(1) + '" fill="' + K[c[2]] + '" fill-opacity="0.85"' + dl(i + n * 5) + '/>';
          }
        });
        for (i = 0; i < 14; i++) {
          s += '<circle cx="' + (14 + hash(i + 70) * 332).toFixed(0) + '" cy="' + (10 + hash(i + 90) * 130).toFixed(0) + '" r="2" fill="var(--muted)" fill-opacity="0.45"/>';
        }
      },
      amp: function () {
        for (i = 0; i < 8; i++) {
          var ps = [], tot = 0, y0 = 15;
          for (j = 0; j < 5; j++) { ps.push(0.15 + hash(i * 5 + j)); tot += ps[j]; }
          for (j = 0; j < 5; j++) {
            var h = 120 * ps[j] / tot;
            s += '<rect x="' + (18 + i * 42) + '" y="' + y0.toFixed(1) + '" width="30" height="' + (h - 2).toFixed(1) + '" rx="2" fill="' + K[j] + '" fill-opacity="' + (j < 4 ? 0.8 : 0.35) + '"/>';
            y0 += h;
          }
        }
      },
      prot: function () {
        var q = "";
        for (x = 16; x <= 208; x += 5) q += x + "," + (75 + Math.sin(x * 0.16) * 26).toFixed(1) + " ";
        s += '<polyline points="' + q + '" fill="none" stroke="var(--c)" stroke-width="11" stroke-opacity="0.25" stroke-linecap="round"/><polyline points="' + q + '" fill="none" stroke="var(--c)" stroke-width="3" stroke-linecap="round"/>';
        [40, 75, 110].forEach(function (yy, k) {
          s += '<polygon points="232,' + (yy - 7) + ' 318,' + (yy - 7) + ' 318,' + (yy - 13) + ' 344,' + yy + ' 318,' + (yy + 13) + ' 318,' + (yy + 7) + ' 232,' + (yy + 7) + '" fill="var(--accent-2)" fill-opacity="' + (0.3 + k * 0.22) + '"/>';
        });
        s += '<path class="e" d="M208 ' + (75 + Math.sin(208 * 0.16) * 26).toFixed(1) + ' Q220 58 232 40"/>';
      },
      md: function () {
        var W = [[92, 76], [250, 58], [198, 114]];
        W.forEach(function (w) {
          for (i = 1; i < 5; i++) {
            s += '<ellipse cx="' + w[0] + '" cy="' + w[1] + '" rx="' + (i * 16) + '" ry="' + (i * 10) + '" fill="none" stroke="var(--c)" stroke-opacity="' + (0.55 - i * 0.1) + '"/>';
          }
        });
        s += '<path class="e" d="M92 76C122 15 190 34 250 58"/><path class="e" d="M250 58C266 104 235 124 198 114"/><path class="e" d="M198 114C148 138 100 120 92 76"/>';
        W.forEach(function (w) {
          s += '<circle class="tw" cx="' + w[0] + '" cy="' + w[1] + '" r="5" fill="var(--accent-2)"/>';
        });
      },
      bed: function () {
        for (i = 0; i < 5; i++) {
          y = 22 + i * 26;
          s += '<line x1="14" y1="' + y + '" x2="346" y2="' + y + '" stroke="var(--muted)" stroke-opacity="0.35"/>';
          x = 14 + hash(i) * 40;
          while (x < 328) {
            var w = 10 + hash(x + i) * 38;
            s += '<rect class="tw" x="' + x.toFixed(0) + '" y="' + (y - 6) + '" width="' + w.toFixed(0) + '" height="12" rx="2.5" fill="var(--c)" fill-opacity="0.78"' + dl(x + i) + '/>';
            x += w + 20 + hash(x * 3 + i) * 68;
          }
        }
      },
      viz: function () {
        s += '<line x1="14" y1="132" x2="350" y2="132" stroke="var(--muted)" stroke-opacity="0.45"/><line x1="14" y1="54" x2="350" y2="54" stroke="var(--accent-2)" stroke-opacity="0.55" stroke-dasharray="4 4"/>';
        for (i = 0; i < 126; i++) {
          var h = 12 + hash(i) * hash(i + 9) * 58 + ((i > 39 && i < 44) || (i > 90 && i < 95) ? 40 : 0);
          s += '<circle class="tw" cx="' + (16 + i * 2.6).toFixed(1) + '" cy="' + (132 - h).toFixed(1) + '" r="2.2" fill="' + (Math.floor(i / 21) % 2 ? "var(--accent-2)" : "var(--c)") + '"' + dl(i * 7) + '/>';
        }
      },
      sea: function () {
        [0, 1, 2].forEach(function (k) {
          var q = "";
          for (x = 0; x <= 360; x += 6) q += x + "," + (36 + k * 16 + Math.sin(x * 0.035 + k) * 8).toFixed(1) + " ";
          s += '<polyline points="' + q + '" fill="none" stroke="var(--c)" stroke-width="2" stroke-opacity="' + (0.85 - k * 0.25) + '"/>';
        });
        for (i = 0; i < 28; i++) {
          s += '<circle class="tw" cx="' + (14 + hash(i) * 332).toFixed(0) + '" cy="' + (94 + hash(i + 50) * 44).toFixed(0) + '" r="' + (2 + hash(i + 9) * 4).toFixed(1) + '" fill="' + (i % 3 ? "var(--accent-2)" : "var(--accent-3)") + '" fill-opacity="0.78"' + dl(i) + '/>';
        }
      }
    };

    builders[p.art]();
    return '<svg viewBox="0 0 360 150" class="art' + (big ? " big" : "") + '" style="--c:' + p.c + '" role="img" aria-label="' + esc(p.title) + ' illustration">' + s + "</svg>";
  }

  function renderInteractiveDAG(p) {
    var W = 760, H = 246, N = [], E = [], cyc = p.t === "cycle", i;
    if (cyc) {
      var len = p.n.length;
      for (i = 0; i < len; i++) {
        var a = (i / len) * Math.PI * 2 - Math.PI / 2;
        N.push([W / 2 + Math.cos(a) * W * 0.3, H / 2 + Math.sin(a) * H * 0.33, p.n[i]]);
      }
      for (i = 0; i < len; i++) E.push([i, (i + 1) % len]);
    } else {
      var cols = [];
      p.n.forEach(function (col, ci) {
        var arr = [].concat(col);
        cols[ci] = [];
        arr.forEach(function (label, ri) {
          cols[ci].push(N.length);
          var x = W * (ci + 0.5) / p.n.length;
          var y = p.t === "wave" ? H / 2 + Math.sin(ci * 1.3) * H * 0.26 : H * (ri + 0.5) / arr.length;
          N.push([x, y, label]);
        });
      });
      cols.forEach(function (colIds, ci) {
        if (ci > 0) {
          cols[ci - 1].forEach(function (src) {
            colIds.forEach(function (dst) { E.push([src, dst]); });
          });
        }
      });
    }

    var edgesSvg = E.map(function (e) {
      var a = N[e[0]], b = N[e[1]], mx = (a[0] + b[0]) / 2;
      var d = cyc
        ? "M" + a[0].toFixed(1) + " " + a[1].toFixed(1) + " L" + b[0].toFixed(1) + " " + b[1].toFixed(1)
        : "M" + a[0].toFixed(1) + " " + a[1].toFixed(1) + " C" + mx.toFixed(1) + " " + a[1].toFixed(1) + " " + mx.toFixed(1) + " " + b[1].toFixed(1) + " " + b[0].toFixed(1) + " " + b[1].toFixed(1);
      return '<path class="e" d="' + d + '"/>';
    }).join("");

    var nodesSvg = N.map(function (q, idx) {
      var words = q[2].split(" ");
      var lines = words.length > 1 && q[2].length > 10 ? [words[0], words.slice(1).join(" ")] : [q[2]];
      var ly = cyc && q[1] < H / 2 - 5 ? q[1] - (lines.length > 1 ? 26 : 14) : q[1] + 20;
      var tspans = lines.map(function (ln, k) {
        return '<tspan x="' + q[0].toFixed(1) + '" dy="' + (k ? 13 : 0) + '">' + esc(ln) + "</tspan>";
      }).join("");
      return '<g class="node-group' + (idx === 0 ? " is-selected" : "") + '" tabindex="0" role="button" data-node="' + esc(q[2]) + '" aria-label="Inspect stage ' + esc(q[2]) + '">' +
        '<circle class="n" cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="8"/>' +
        '<text x="' + q[0].toFixed(1) + '" y="' + ly.toFixed(1) + '">' + tspans + "</text></g>";
    }).join("");

    return '<svg viewBox="0 0 ' + W + " " + H + '" class="g big" style="--c:' + p.c + '" role="img" aria-label="' + esc(p.title) + ' interactive workflow DAG">' + edgesSvg + nodesSvg + "</svg>";
  }

  /* --------------------------------------------------------------------------
   * BENTO CASE STUDIES & INTERACTIVE MODAL
   * ------------------------------------------------------------------------*/
  var plist = $("#plist");
  var filterBar = $("#project-filters");
  var csDialog = $("#cs-dialog");
  var csBody = $("#cs-body");
  var csKicker = $("#cs-kicker");
  var activeProjIndex = 0;

  function renderProjectsGrid(filter) {
    if (!plist) return;
    var matching = PROJECTS.filter(function (p) { return filter === "all" || p.cat === filter; });
    plist.innerHTML = matching.map(function (p) {
      var idx = PROJECTS.indexOf(p);
      var spanAttr = filter === "all" ? ' data-span="' + p.span + '"' : "";
      var singleCls = filter !== "all" && matching.length === 2 ? " is-filtered-single" : "";
      var topTags = p.tags.slice(0, 3).map(function (t) {
        return '<span class="chip">' + esc(t) + "</span>";
      }).join("");
      return '<button class="proj spotlight reveal in' + singleCls + '" type="button" data-i="' + idx + '"' + spanAttr + ' style="--c:' + p.c + '">' +
        '<div class="pv">' + renderArt(p, false) + "</div>" +
        '<div class="proj-top mono"><span>' + esc(p.org) + "</span><span>" + String(idx + 1).padStart(2, "0") + "</span></div>" +
        "<h3>" + esc(p.title) + "</h3>" +
        "<p>" + esc(p.k) + "</p>" +
        '<div class="proj-foot"><div class="proj-tags-mini">' + topTags + '</div><span class="proj-open mono">Inspect →</span></div>' +
        "</button>";
    }).join("");
    bindSpotlights();

  if (finePointer && !prefersReduced) {
    $$(".magnetic").forEach(function (btn) {
      btn.addEventListener("pointermove", function (e) {
        var r = btn.getBoundingClientRect();
        var dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
        var dy = (e.clientY - (r.top + r.height / 2)) * 0.2;
        btn.style.transform = "translate(" + dx.toFixed(1) + "px, " + (dy - 2).toFixed(1) + "px)";
      });
      btn.addEventListener("pointerleave", function () {
        btn.style.transform = "";
      });
    });
  }
  }

  function openCaseStudy(idx) {
    var p = PROJECTS[idx];
    if (!p || !csDialog || !csBody) return;
    activeProjIndex = idx;
    csBody.style.setProperty("--c", p.c);
    if (csKicker) {
      csKicker.style.setProperty("--c", p.c);
      csKicker.textContent = p.org.toUpperCase() + " · CASE STUDY 0" + (idx + 1);
    }

    var firstNode = Array.isArray(p.n[0]) ? p.n[0][0] : p.n[0];
    var firstDoc = (p.nodeDocs && p.nodeDocs[firstNode]) || p.o;

    var block = function (h, txt) {
      return txt ? "<div><h4>" + h + "</h4><p>" + esc(txt) + "</p></div>" : "";
    };

    var prevIdx = (idx - 1 + PROJECTS.length) % PROJECTS.length;
    var nextIdx = (idx + 1) % PROJECTS.length;

    csBody.innerHTML =
      '<h3 class="cst" id="cst">' + esc(p.title) + "</h3>" +
      '<p class="dialog-lead">' + esc(p.k) + "</p>" +
      renderArt(p, true) +
      "<h4>Interactive Architecture (click any stage node)</h4>" +
      renderInteractiveDAG(p) +
      '<div class="dag-inspector" id="dag-inspector" style="--c:' + p.c + '"><strong>' + esc(firstNode) + "</strong><span>" + esc(firstDoc) + "</span></div>" +
      '<div class="cs-cols">' + block("Problem", p.p) + block("Objective", p.o) + block("My Contribution", p.m) + block("Outcome", p.r) + "</div>" +
      "<h4>Technologies &amp; Runtimes</h4>" +
      '<div class="skill-chips">' + p.tags.map(function (t) { return '<span class="chip">' + esc(t) + "</span>"; }).join("") + "</div>" +
      '<div class="cs-nav">' +
      '<button class="btn btn-glass" type="button" id="cs-prev">← ' + esc(PROJECTS[prevIdx].title) + "</button>" +
      '<button class="btn btn-glass" type="button" id="cs-next">' + esc(PROJECTS[nextIdx].title) + " →</button>" +
      "</div>";

    var inspector = $("#dag-inspector", csBody);
    $$(".node-group", csBody).forEach(function (g) {
      function selectNode() {
        $$(".node-group", csBody).forEach(function (x) { x.classList.remove("is-selected"); });
        g.classList.add("is-selected");
        var name = g.getAttribute("data-node");
        var desc = (p.nodeDocs && p.nodeDocs[name]) || "Stage within " + p.title + ".";
        inspector.innerHTML = "<strong>" + esc(name) + "</strong><span>" + esc(desc) + "</span>";
      }
      g.addEventListener("click", selectNode);
      g.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectNode();
        }
      });
    });

    $("#cs-prev", csBody).addEventListener("click", function () { openCaseStudy(prevIdx); csBody.scrollTop = 0; });
    $("#cs-next", csBody).addEventListener("click", function () { openCaseStudy(nextIdx); csBody.scrollTop = 0; });

    if (!csDialog.open) csDialog.showModal();
  }

  renderProjectsGrid("all");

  if (plist) {
    plist.addEventListener("click", function (e) {
      var btn = e.target.closest(".proj");
      if (btn) openCaseStudy(Number(btn.dataset.i));
    });
  }

  if (filterBar) {
    filterBar.addEventListener("click", function (e) {
      var btn = e.target.closest(".filter-pill");
      if (!btn) return;
      $$(".filter-pill", filterBar).forEach(function (b) {
        var active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderProjectsGrid(btn.dataset.filter);
    });
  }

  if ($("#cs-close") && csDialog) {
    $("#cs-close").addEventListener("click", function () { csDialog.close(); });
    csDialog.addEventListener("click", function (e) {
      if (e.target === csDialog) csDialog.close();
    });
  }

  /* --------------------------------------------------------------------------
   * SKILLS TABS & REAL-TIME TOOL FILTER
   * ------------------------------------------------------------------------*/
  var tabsEl = $("#skill-tabs");
  var skpEl = $("#skp");
  var searchInput = $("#tool-search");
  var clearBtn = $("#tool-search-clear");
  var skillStatus = $("#skill-status");
  var skillKeys = Object.keys(SKILLS);
  var currentCat = skillKeys[0];

  function renderSkillCategory(cat) {
    currentCat = cat;
    if (tabsEl) {
      $$(".tab", tabsEl).forEach(function (b) {
        b.setAttribute("aria-selected", String(b.dataset.k === cat));
      });
    }
    if (skillStatus) skillStatus.textContent = "Showing " + SKILLS[cat].length + " tools in " + cat;
    if (skpEl) {
      skpEl.setAttribute("aria-label", cat);
      skpEl.innerHTML = SKILLS[cat].map(function (t) {
        return '<span class="chip">' + esc(t) + "</span>";
      }).join("");
    }
  }

  function renderSkillSearch(q) {
    var needle = q.trim().toLowerCase();
    if (!needle) {
      if (clearBtn) clearBtn.hidden = true;
      renderSkillCategory(currentCat);
      return;
    }
    if (clearBtn) clearBtn.hidden = false;
    var matches = [];
    skillKeys.forEach(function (cat) {
      SKILLS[cat].forEach(function (tool) {
        if (tool.toLowerCase().indexOf(needle) !== -1 || cat.toLowerCase().indexOf(needle) !== -1) {
          matches.push({ tool: tool, cat: cat });
        }
      });
    });
    if (skillStatus) {
      skillStatus.textContent = matches.length
        ? "Found " + matches.length + ' matching tool' + (matches.length === 1 ? "" : "s") + ' for "' + q.trim() + '"'
        : 'No tools matched "' + q.trim() + '" — try GATK, SLURM, Apptainer, PyEMMA, or STAR';
    }
    if (skpEl) {
      skpEl.innerHTML = matches.map(function (m) {
        return '<span class="chip">' + esc(m.tool) + '<span class="chip-cat">' + esc(m.cat) + "</span></span>";
      }).join("");
    }
  }

  if (tabsEl) {
    tabsEl.innerHTML = skillKeys.map(function (k) {
      return '<button class="tab" type="button" role="tab" data-k="' + esc(k) + '"><span>' + esc(k) + '</span><span class="tab-count">' + SKILLS[k].length + "</span></button>";
    }).join("");
    tabsEl.addEventListener("click", function (e) {
      var b = e.target.closest(".tab");
      if (!b) return;
      if (searchInput) searchInput.value = "";
      if (clearBtn) clearBtn.hidden = true;
      renderSkillCategory(b.dataset.k);
    });
    renderSkillCategory(skillKeys[0]);
  }

  if (searchInput) {
    searchInput.addEventListener("input", function () { renderSkillSearch(searchInput.value); });
    searchInput.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && searchInput.value) {
        e.stopPropagation();
        searchInput.value = "";
        renderSkillSearch("");
      }
    });
  }
  if (clearBtn && searchInput) {
    clearBtn.addEventListener("click", function () {
      searchInput.value = "";
      renderSkillSearch("");
      searchInput.focus();
    });
  }

  /* --------------------------------------------------------------------------
   * SPOTLIGHT GLOW & PORTRAIT 3D TILT (fine pointer only)
   * ------------------------------------------------------------------------*/
  function bindSpotlights() {
    if (!finePointer || prefersReduced) return;
    $$(".spotlight").forEach(function (el) {
      if (el.dataset.spotBound) return;
      el.dataset.spotBound = "1";
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        el.style.setProperty("--mx", (e.clientX - r.left).toFixed(1) + "px");
        el.style.setProperty("--my", (e.clientY - r.top).toFixed(1) + "px");
      });
    });
  }
  bindSpotlights();

  if (finePointer && !prefersReduced) {
    $$(".magnetic").forEach(function (btn) {
      btn.addEventListener("pointermove", function (e) {
        var r = btn.getBoundingClientRect();
        var dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
        var dy = (e.clientY - (r.top + r.height / 2)) * 0.2;
        btn.style.transform = "translate(" + dx.toFixed(1) + "px, " + (dy - 2).toFixed(1) + "px)";
      });
      btn.addEventListener("pointerleave", function () {
        btn.style.transform = "";
      });
    });
  }

  var portrait = $("#portrait-tilt");
  if (portrait && finePointer && !prefersReduced) {
    portrait.addEventListener("pointermove", function (e) {
      var r = portrait.getBoundingClientRect();
      var dx = (e.clientX - r.left) / r.width - 0.5;
      var dy = (e.clientY - r.top) / r.height - 0.5;
      portrait.style.transform = "perspective(900px) rotateX(" + (-dy * 7).toFixed(2) + "deg) rotateY(" + (dx * 8).toFixed(2) + "deg)";
    });
    portrait.addEventListener("pointerleave", function () {
      portrait.style.transform = "";
    });
  }

  /* --------------------------------------------------------------------------
   * HERO 3D DNA-TO-CLUSTER CANVAS
   * ------------------------------------------------------------------------*/
  var heroCanvas = $("#hero-canvas");
  if (heroCanvas) {
    var hx = heroCanvas.getContext("2d");
    var HW = 0, HH = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var heroMode = "bridge";
    var heroPaused = false;
    var yawOffset = 0, pitchOffset = 0, dragging = false, lastX = 0, lastY = 0;
    var hoverX = -99, hoverY = -99;
    var SEQ = [];
    for (var bi = 0; bi < 34; bi++) SEQ.push((bi * 5 + bi * bi) % 4);

    function sizeHero() {
      HW = heroCanvas.clientWidth || 500;
      HH = heroCanvas.clientHeight || 420;
      heroCanvas.width = HW * dpr;
      heroCanvas.height = HH * dpr;
      hx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function baseColor(b) {
      var hues = [190, 218, 165, 202];
      return "hsl(" + hues[b] + ", 84%, " + themeCols.l + "%)";
    }

    var simTime = 0, lastTick = 0;
    function drawHero(now) {
      if (!lastTick) lastTick = now;
      var dt = Math.min(50, now - lastTick);
      lastTick = now;
      if (!heroPaused && !prefersReduced) simTime += dt;

      var T = simTime;
      var yaw = yawOffset + (prefersReduced ? 0.55 : T * 0.00072);
      var NB = 34;
      var showBridge = heroMode === "bridge";
      var cx = showBridge ? HW * 0.34 : HW * 0.5;
      var A = showBridge ? Math.min(HW * 0.125, 62) : Math.min(HW * 0.17, 86);
      var top = HH * 0.1;
      var H8 = HH * 0.8;
      var gap = H8 / (NB - 1);

      hx.clearRect(0, 0, HW, HH);

      // Subtle coordinate backdrop grid
      hx.strokeStyle = themeCols.muted;
      hx.globalAlpha = themeCols.dark ? 0.06 : 0.08;
      hx.lineWidth = 1;
      hx.beginPath();
      for (var gx = 32; gx < HW; gx += 42) { hx.moveTo(gx, 0); hx.lineTo(gx, HH); }
      for (var gy = 32; gy < HH; gy += 42) { hx.moveTo(0, gy); hx.lineTo(HW, gy); }
      hx.stroke();

      // Cluster Racks & Particle Links in Bridge mode
      if (showBridge) {
        var rx = HW * 0.63;
        var rw = Math.max(26, HW * 0.095);
        var rg = Math.max(6, HW * 0.018);
        var sh = (H8 - 16) / 12;

        for (var r = 0; r < 3; r++) {
          var rxPos = rx + r * (rw + rg);
          hx.globalAlpha = 0.52;
          hx.strokeStyle = themeCols.muted;
          hx.strokeRect(rxPos, top, rw, H8);
          for (var s = 0; s < 12; s++) {
            var sy = top + 8 + s * sh;
            var active = prefersReduced ? (r + s) % 3 !== 0 : Math.sin(T * 0.0018 + r * 2.3 + s * 1.7) > 0.05;
            hx.globalAlpha = 0.12;
            hx.fillStyle = themeCols.muted;
            hx.fillRect(rxPos + 5, sy, rw - 10, sh - 4);
            hx.globalAlpha = active ? 1 : 0.25;
            hx.fillStyle = active ? (s % 4 === 0 ? themeCols.c2 : themeCols.c1) : themeCols.muted;
            hx.beginPath();
            hx.arc(rxPos + rw - 9, sy + (sh - 4) / 2, 2.2, 0, Math.PI * 2);
            hx.fill();
          }
        }
        hx.globalAlpha = 0.85;
        hx.fillStyle = themeCols.muted;
        hx.font = '11px "JetBrains Mono", monospace';
        hx.fillText("SLURM // ICE CLOUD", rx, top + H8 + 20);

        hx.strokeStyle = themeCols.c1;
        hx.globalAlpha = 0.2;
        hx.beginPath();
        for (var k = 0; k < 9; k++) {
          var xStart = cx + A + 14;
          var yStart = top + (2 + k * 3.6) * gap;
          var yEnd = top + 8 + Math.round(k * 1.375) * sh + (sh - 4) / 2;
          hx.moveTo(xStart, yStart);
          hx.bezierCurveTo((xStart + rx) * 0.5, yStart, (xStart + rx) * 0.5, yEnd, rx, yEnd);
        }
        hx.stroke();

        // Data packet pulses
        hx.globalAlpha = 1;
        for (var pk = 0; pk < 9; pk++) {
          var p = prefersReduced ? 0.5 : (T * 0.00045 + pk * 0.13) % 1;
          var x1 = cx + A + 14;
          var y1 = top + (2 + pk * 3.6) * gap;
          var y2 = top + 8 + Math.round(pk * 1.375) * sh + (sh - 4) / 2;
          var xm = (x1 + rx) * 0.5;
          var u = 1 - p;
          var bx = u * u * u * x1 + 3 * u * u * p * xm + 3 * u * p * p * xm + p * p * p * rx;
          var by = u * u * u * y1 + 3 * u * u * p * y1 + 3 * u * p * p * y2 + p * p * p * y2;
          hx.fillStyle = pk % 2 ? themeCols.c2 : themeCols.c1;
          hx.beginPath();
          hx.arc(bx, by, 2.4, 0, Math.PI * 2);
          hx.fill();
        }
      }

      // Helix Strands
      hx.lineWidth = 2.4;
      hx.strokeStyle = themeCols.c1;
      for (var st = 0; st < NB * 3; st++) {
        var a0 = yaw + st * 0.1833;
        var a1 = a0 + 0.1833;
        var ya = top + (st / 3) * gap + pitchOffset * (st / (NB * 3) - 0.5) * 20;
        var yb = top + ((st + 1) / 3) * gap + pitchOffset * ((st + 1) / (NB * 3) - 0.5) * 20;
        [1, -1].forEach(function (dir) {
          hx.globalAlpha = 0.18 + 0.68 * ((dir * Math.sin(a0) + 1) / 2);
          hx.strokeStyle = dir === 1 ? themeCols.c1 : themeCols.c2;
          hx.beginPath();
          hx.moveTo(cx + dir * Math.cos(a0) * A, ya);
          hx.lineTo(cx + dir * Math.cos(a1) * A, yb);
          hx.stroke();
        });
      }

      // Base Pairs & Hover Inspection
      var hitIdx = -1, hitDist = 15;
      for (var bp = 0; bp < NB; bp++) {
        var ang = yaw + bp * 0.55;
        var dx = Math.cos(ang) * A;
        var zDepth = (Math.sin(ang) + 1) / 2;
        var bCode = SEQ[bp];
        var yPos = top + bp * gap + pitchOffset * (bp / NB - 0.5) * 20;

        hx.lineWidth = 1.9;
        hx.globalAlpha = 0.3 + 0.65 * zDepth;
        hx.strokeStyle = baseColor(bCode);
        hx.beginPath(); hx.moveTo(cx + dx, yPos); hx.lineTo(cx, yPos); hx.stroke();
        hx.strokeStyle = baseColor(bCode ^ 1);
        hx.beginPath(); hx.moveTo(cx, yPos); hx.lineTo(cx - dx, yPos); hx.stroke();

        hx.fillStyle = baseColor(bCode);
        hx.beginPath(); hx.arc(cx + dx, yPos, 3 + 1.8 * zDepth, 0, Math.PI * 2); hx.fill();
        hx.fillStyle = baseColor(bCode ^ 1);
        hx.beginPath(); hx.arc(cx - dx, yPos, 3 + 1.8 * (1 - zDepth), 0, Math.PI * 2); hx.fill();

        if (Math.abs(hoverY - yPos) < hitDist && Math.abs(hoverX - cx) < A + 20) {
          hitDist = Math.abs(hoverY - yPos);
          hitIdx = bp;
        }
      }

      var readoutEl = $("#hero-bp-readout");
      if (hitIdx >= 0) {
        var yh = top + hitIdx * gap + pitchOffset * (hitIdx / NB - 0.5) * 20;
        var letters = "ATGC";
        var pairText = letters[SEQ[hitIdx]] + "–" + letters[SEQ[hitIdx] ^ 1] + " · bp " + (hitIdx + 1);
        hx.globalAlpha = 1;
        hx.strokeStyle = themeCols.c1;
        hx.lineWidth = 1.5;
        hx.strokeRect(cx - A - 10, yh - 8, 2 * A + 20, 16);
        hx.fillStyle = themeCols.text;
        hx.font = '11px "JetBrains Mono", monospace';
        hx.textAlign = "right";
        hx.fillText(pairText, cx - A - 16, yh + 4);
        hx.textAlign = "left";
        if (readoutEl) readoutEl.textContent = pairText.toUpperCase();
      } else if (readoutEl) {
        readoutEl.textContent = heroMode === "bridge" ? "HOVER BASE PAIR · DRAG TO ROTATE" : "HELIX FOCUS MODE";
      }

      hx.globalAlpha = 1;
    }

    heroCanvas.addEventListener("pointermove", function (e) {
      var r = heroCanvas.getBoundingClientRect();
      hoverX = e.clientX - r.left;
      hoverY = e.clientY - r.top;
      if (dragging) {
        yawOffset += (e.clientX - lastX) * 0.011;
        pitchOffset = Math.max(-1.2, Math.min(1.2, pitchOffset + (e.clientY - lastY) * 0.008));
        lastX = e.clientX;
        lastY = e.clientY;
      }
      if (prefersReduced || heroPaused) drawHero(performance.now());
    });
    heroCanvas.addEventListener("pointerdown", function (e) {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      heroCanvas.setPointerCapture(e.pointerId);
    });
    ["pointerup", "pointercancel"].forEach(function (ev) {
      heroCanvas.addEventListener(ev, function () { dragging = false; });
    });
    heroCanvas.addEventListener("pointerleave", function () {
      hoverX = hoverY = -99;
      if (prefersReduced || heroPaused) drawHero(performance.now());
    });

    $$("[data-hero-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        heroMode = btn.dataset.heroMode;
        $$("[data-hero-mode]").forEach(function (b) { b.classList.toggle("is-active", b === btn); });
        drawHero(performance.now());
      });
    });

    var pauseBtn = $("#hero-pause");
    if (pauseBtn) {
      if (prefersReduced) {
        heroPaused = true;
        pauseBtn.textContent = "Play";
        pauseBtn.setAttribute("aria-pressed", "true");
      }
      pauseBtn.addEventListener("click", function () {
        heroPaused = !heroPaused;
        pauseBtn.textContent = heroPaused ? "Play" : "Pause";
        pauseBtn.setAttribute("aria-pressed", String(heroPaused));
      });
    }

    sizeHero();
    onThemeCallbacks.push(function () { drawHero(performance.now()); });
    window.addEventListener("resize", function () { sizeHero(); drawHero(performance.now()); });
    (function loop(t) {
      drawHero(t);
      if (!prefersReduced) requestAnimationFrame(loop);
    })(0);
  }

  /* --------------------------------------------------------------------------
   * SCROLL-SCRUBBED 4-ACT STORY CANVAS ENGINE
   * ------------------------------------------------------------------------*/
  var storyCanvas = $("#story-canvas");
  var storySteps = $$(".story-step");
  var storyDots = $$("[data-jump-act]");
  var storyHudAct = $("#story-hud-act");
  var storyHudPct = $("#story-hud-pct");
  var storyFill = $("#story-progress-fill");
  var ACT_TITLES = [
    "ACT 01 · SEQUENCE & CALLING",
    "ACT 02 · NEXTFLOW DSL2 & CONTAINERS",
    "ACT 03 · ADAPTIVE MOLECULAR DYNAMICS",
    "ACT 04 · ICE CLOUD & PORTAL SCALE"
  ];

  if (storyCanvas && storySteps.length) {
    var sx = storyCanvas.getContext("2d");
    var SW = 0, SH = 0, sdpr = Math.min(window.devicePixelRatio || 1, 2);
    var targetProgress = 0;
    var smoothProgress = 0;
    var manualAct = null;

    function sizeStory() {
      SW = storyCanvas.clientWidth || 560;
      SH = storyCanvas.clientHeight || 420;
      storyCanvas.width = SW * sdpr;
      storyCanvas.height = SH * sdpr;
      sx.setTransform(sdpr, 0, 0, sdpr, 0, 0);
    }

    var lastRenderedAct = -1;
    var lastRenderedPct = -1;
    function setActiveActUI(actIdx, pct) {
      var pctInt = Math.round(pct * 100);
      if (actIdx !== lastRenderedAct) {
        lastRenderedAct = actIdx;
        storySteps.forEach(function (el, i) { el.classList.toggle("is-active", i === actIdx); });
        storyDots.forEach(function (el, i) {
          var on = i === actIdx;
          el.classList.toggle("is-active", on);
          el.setAttribute("aria-selected", String(on));
        });
        if (storyHudAct) storyHudAct.textContent = ACT_TITLES[actIdx];
        if (storyFill) storyFill.style.width = (25 + actIdx * 25) + "%";
      }
      if (pctInt !== lastRenderedPct) {
        lastRenderedPct = pctInt;
        if (storyHudPct) storyHudPct.textContent = pctInt + "%";
      }
    }

    function computeStoryScroll() {
      if (manualAct !== null) return;
      var container = $("#story-steps");
      if (!container) return;
      var r = container.getBoundingClientRect();
      var vh = window.innerHeight;
      var span = Math.max(1, r.height - vh * 0.45);
      var raw = (vh * 0.42 - r.top) / span;
      targetProgress = Math.max(0, Math.min(1, raw));
    }

    function drawStory(t) {
      smoothProgress += (targetProgress - smoothProgress) * (prefersReduced ? 1 : 0.12);
      var p = smoothProgress;
      var act = Math.min(3, Math.floor(p * 3.999));
      setActiveActUI(act, p);

      sx.clearRect(0, 0, SW, SH);

      // Background subtle perspective dots
      sx.fillStyle = themeCols.muted;
      sx.globalAlpha = themeCols.dark ? 0.14 : 0.16;
      for (var gx = 24; gx < SW; gx += 32) {
        for (var gy = 24; gy < SH; gy += 32) {
          sx.fillRect(gx, gy, 1.5, 1.5);
        }
      }

      var w0 = Math.max(0, 1 - Math.abs(p * 3 - 0) * 1.15);
      var w1 = Math.max(0, 1 - Math.abs(p * 3 - 1) * 1.15);
      var w2 = Math.max(0, 1 - Math.abs(p * 3 - 2) * 1.15);
      var w3 = Math.max(0, 1 - Math.abs(p * 3 - 3) * 1.15);
      var time = prefersReduced ? 0 : t;

      // ACT 0: Sequence Tracks & Variant Calling
      if (w0 > 0.02) {
        sx.save();
        sx.globalAlpha = w0;
        var refY = SH * 0.24;
        sx.strokeStyle = themeCols.c1;
        sx.lineWidth = 2.5;
        sx.beginPath(); sx.moveTo(42, refY); sx.lineTo(SW - 42, refY); sx.stroke();
        sx.fillStyle = themeCols.text;
        sx.font = '11px "JetBrains Mono", monospace';
        sx.fillText("GRCh38 // ALIGNED READS + GATK / PARABRICKS", 42, refY - 14);

        for (var row = 0; row < 7; row++) {
          var ry = refY + 26 + row * 28;
          for (var seg = 0; seg < 4; seg++) {
            var segX = 46 + ((seg * 135 + row * 48 + (time * 0.025)) % (SW - 165));
            var segW = 62 + hash(row * 7 + seg) * 44;
            sx.fillStyle = (seg + row) % 3 === 0 ? themeCols.c2 : themeCols.c1;
            sx.globalAlpha = w0 * 0.35;
            sx.fillRect(segX, ry, segW, 12);
            if (Math.abs(segX + segW * 0.5 - SW * 0.56) < 60) {
              sx.globalAlpha = w0;
              sx.fillStyle = themeCols.c2;
              sx.fillRect(SW * 0.56 - 2, ry - 1, 4, 14);
            }
          }
        }
        // Highlight SNV pileup column
        sx.globalAlpha = w0 * 0.9;
        sx.strokeStyle = themeCols.c2;
        sx.setLineDash([4, 4]);
        sx.strokeRect(SW * 0.56 - 16, refY - 8, 32, 224);
        sx.setLineDash([]);
        sx.fillStyle = themeCols.c2;
        sx.fillText("VCF: SNV PASS", SW * 0.56 + 24, refY + 14);
        sx.restore();
      }

      // ACT 1: Nextflow DSL2 Channels & Container Rings
      if (w1 > 0.02) {
        sx.save();
        sx.globalAlpha = w1;
        var cols = [
          [{ x: 0.16, y: 0.5, lbl: "FASTQ" }],
          [{ x: 0.4, y: 0.3, lbl: "QC / TRIM" }, { x: 0.4, y: 0.7, lbl: "ALIGN" }],
          [{ x: 0.65, y: 0.3, lbl: "CALL" }, { x: 0.65, y: 0.7, lbl: "FILTER" }],
          [{ x: 0.86, y: 0.5, lbl: "VEP" }]
        ];
        var edges = [[0,0,1,0],[0,0,1,1],[1,0,2,0],[1,1,2,0],[1,1,2,1],[2,0,3,0],[2,1,3,0]];

        edges.forEach(function (ed, idx) {
          var a = cols[ed[0]][ed[1]], b = cols[ed[2]][ed[3]];
          var ax = a.x * SW, ay = a.y * SH, bx = b.x * SW, by = b.y * SH, mx = (ax + bx) * 0.5;
          sx.strokeStyle = themeCols.c1;
          sx.globalAlpha = w1 * 0.4;
          sx.lineWidth = 2;
          sx.beginPath(); sx.moveTo(ax, ay); sx.bezierCurveTo(mx, ay, mx, by, bx, by); sx.stroke();

          var u = prefersReduced ? 0.5 : (time * 0.0007 + idx * 0.17) % 1;
          var inv = 1 - u;
          var px = inv*inv*inv*ax + 3*inv*inv*u*mx + 3*inv*u*u*mx + u*u*u*bx;
          var py = inv*inv*inv*ay + 3*inv*inv*u*ay + 3*inv*u*u*by + u*u*u*by;
          sx.globalAlpha = w1;
          sx.fillStyle = themeCols.c2;
          sx.beginPath(); sx.arc(px, py, 3.5, 0, Math.PI * 2); sx.fill();
        });

        cols.forEach(function (col) {
          col.forEach(function (nd, idx) {
            var nx = nd.x * SW, ny = nd.y * SH;
            // Container pod ring
            sx.globalAlpha = w1 * 0.6;
            sx.strokeStyle = themeCols.c3;
            sx.setLineDash([5, 4]);
            sx.beginPath(); sx.arc(nx, ny, 30, time * 0.0005 + idx, time * 0.0005 + idx + Math.PI * 1.6); sx.stroke();
            sx.setLineDash([]);
            sx.globalAlpha = w1;
            sx.fillStyle = themeCols.bg;
            sx.strokeStyle = themeCols.c1;
            sx.lineWidth = 2.2;
            sx.beginPath(); sx.arc(nx, ny, 18, 0, Math.PI * 2); sx.fill(); sx.stroke();
            sx.fillStyle = themeCols.text;
            sx.font = '10px "JetBrains Mono", monospace';
            sx.textAlign = "center";
            sx.fillText(nd.lbl, nx, ny + 44);
          });
        });
        sx.textAlign = "left";
        sx.restore();
      }

      // ACT 2: Adaptive Molecular Dynamics Energy Landscape
      if (w2 > 0.02) {
        sx.save();
        sx.globalAlpha = w2;
        var rows = 14, colsN = 22;
        var padX = 54, padY = 66, wSpan = SW - padX * 2, hSpan = SH - padY * 2;
        for (var r = 0; r < rows; r++) {
          sx.beginPath();
          for (var c = 0; c < colsN; c++) {
            var u = c / (colsN - 1), v = r / (rows - 1);
            var basin1 = -38 * Math.exp(-((u - 0.3) * (u - 0.3) + (v - 0.45) * (v - 0.45)) * 22);
            var basin2 = -48 * Math.exp(-((u - 0.72) * (u - 0.72) + (v - 0.56) * (v - 0.56)) * 26);
            var wave = Math.sin(u * 8 + time * 0.001) * 4;
            var px = padX + u * wSpan + (v - 0.5) * 32;
            var py = padY + v * hSpan * 0.85 + basin1 + basin2 + wave + 24;
            if (c === 0) sx.moveTo(px, py); else sx.lineTo(px, py);
          }
          sx.strokeStyle = r % 2 ? themeCols.c1 : themeCols.c2;
          sx.globalAlpha = w2 * (0.25 + (r / rows) * 0.45);
          sx.lineWidth = 1.5;
          sx.stroke();
        }
        // Adaptive sampling walkers jumping between basins
        var seeds = [[0.3, 0.45], [0.72, 0.56], [0.52, 0.32]];
        seeds.forEach(function (sd, idx) {
          var sxPos = padX + sd[0] * wSpan + (sd[1] - 0.5) * 32 + Math.cos(time * 0.002 + idx * 2) * 14;
          var syPos = padY + sd[1] * hSpan * 0.85 - 16 + Math.sin(time * 0.0025 + idx) * 10;
          sx.globalAlpha = w2;
          sx.fillStyle = idx === 1 ? themeCols.c2 : themeCols.c1;
          sx.beginPath(); sx.arc(sxPos, syPos, 6, 0, Math.PI * 2); sx.fill();
          sx.strokeStyle = themeCols.text;
          sx.lineWidth = 1.5;
          sx.beginPath(); sx.arc(sxPos, syPos, 11, 0, Math.PI * 2); sx.stroke();
        });
        sx.fillStyle = themeCols.text;
        sx.font = '11px "JetBrains Mono", monospace';
        sx.fillText("PYEMMA / GROMACS ADAPTIVE SEEDING", 42, 42);
        sx.restore();
      }

      // ACT 3: ICE Cloud & NIOT Isometric Compute Matrix
      if (w3 > 0.02) {
        sx.save();
        sx.globalAlpha = w3;
        var gridX = 4, gridY = 3;
        var tileW = Math.min(92, (SW - 140) / gridX), tileH = 56;
        var startX = (SW - gridX * tileW) * 0.5;
        var startY = (SH - gridY * tileH) * 0.5 + 10;

        for (var gyi = 0; gyi < gridY; gyi++) {
          for (var gxi = 0; gxi < gridX; gxi++) {
            var tx = startX + gxi * tileW + 6;
            var ty = startY + gyi * tileH + 6;
            var tw = tileW - 12, th = tileH - 12;
            var pulse = prefersReduced ? 0.7 : 0.4 + 0.6 * ((Math.sin(time * 0.003 + gxi * 1.4 + gyi * 2.1) + 1) * 0.5);

            sx.globalAlpha = w3 * 0.85;
            sx.fillStyle = themeCols.bg;
            sx.strokeStyle = (gxi + gyi) % 2 === 0 ? themeCols.c1 : themeCols.c2;
            sx.lineWidth = 1.6;
            sx.beginPath();
            if (typeof sx.roundRect === "function") {
              sx.roundRect(tx, ty, tw, th, 8);
            } else {
              sx.rect(tx, ty, tw, th);
            }
            sx.fill();
            sx.stroke();

            sx.globalAlpha = w3 * pulse;
            sx.fillStyle = (gxi + gyi) % 2 === 0 ? themeCols.c1 : themeCols.c2;
            sx.fillRect(tx + 10, ty + 14, (tw - 20) * pulse, 4);
            sx.fillStyle = themeCols.muted;
            sx.font = '9px "JetBrains Mono", monospace';
            sx.fillText("NODE 0" + (gyi * gridX + gxi + 1), tx + 10, ty + th - 10);
          }
        }
        sx.globalAlpha = w3;
        sx.fillStyle = themeCols.text;
        sx.font = '11px "JetBrains Mono", monospace';
        sx.fillText("ICE CLOUD HPC // NIOT MARINE PORTAL", 42, 42);
        sx.restore();
      }

      sx.globalAlpha = 1;
    }

    storySteps.forEach(function (step, idx) {
      function jumpToAct() {
        manualAct = idx;
        targetProgress = idx / 3;
        setActiveActUI(idx, targetProgress);
        if (prefersReduced) drawStory(0);
        setTimeout(function () { manualAct = null; }, 900);
      }
      step.addEventListener("click", jumpToAct);
      step.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); jumpToAct(); }
      });
    });

    storyDots.forEach(function (dot) {
      dot.addEventListener("click", function () {
        var idx = Number(dot.dataset.jumpAct);
        manualAct = idx;
        targetProgress = idx / 3;
        setActiveActUI(idx, targetProgress);
        storySteps[idx].scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "center" });
        setTimeout(function () { manualAct = null; }, 900);
      });
    });

    sizeStory();
    computeStoryScroll();
    onThemeCallbacks.push(function () { drawStory(performance.now()); });
    window.addEventListener("resize", function () { sizeStory(); drawStory(performance.now()); });
    window.addEventListener("scroll", computeStoryScroll, { passive: true });
    (function storyLoop(t) {
      drawStory(t);
      if (!prefersReduced) requestAnimationFrame(storyLoop);
    })(0);
  }

  /* --------------------------------------------------------------------------
   * COMMAND PALETTE (⌘K / Ctrl+K)
   * ------------------------------------------------------------------------*/
  var cmdDialog = $("#cmd-dialog");
  var cmdInput = $("#cmd-input");
  var cmdList = $("#cmd-list");
  var cmdSelected = 0;

  var COMMANDS = [
    { label: "Jump to Pipeline Odyssey", cat: "Section", run: function () { location.hash = "#story"; } },
    { label: "Jump to Case Studies", cat: "Section", run: function () { location.hash = "#projects"; } },
    { label: "Jump to Profile & Methodology", cat: "Section", run: function () { location.hash = "#about"; } },
    { label: "Jump to Career Experience", cat: "Section", run: function () { location.hash = "#experience"; } },
    { label: "Jump to Skills & Tool Matrix", cat: "Section", run: function () { location.hash = "#skills"; } },
    { label: "Jump to Education & Teaching", cat: "Section", run: function () { location.hash = "#education"; } },
    { label: "Jump to Contact", cat: "Section", run: function () { location.hash = "#contact"; } },
    { label: "Toggle Dark / Light Theme", cat: "Action", run: function () { if (themeBtn) themeBtn.click(); } },
    { label: "Copy Email (saurabhbobade3@gmail.com)", cat: "Action", run: function () { copyText("saurabhbobade3@gmail.com", "Email copied: saurabhbobade3@gmail.com"); } },
    { label: "Download CV (Saurabh_Bobade_CV.pdf)", cat: "Document", run: function () { var a = document.createElement("a"); a.href = "Saurabh_Bobade_CV.pdf"; a.download = ""; a.click(); } },
    { label: "Open GitHub Profile", cat: "External", run: function () { window.open("https://github.com/DatGuySaurabh", "_blank", "noopener,noreferrer"); } },
    { label: "Open LinkedIn Profile", cat: "External", run: function () { window.open("https://www.linkedin.com/in/saurabh-bobade-00a7861b9", "_blank", "noopener,noreferrer"); } }
  ].concat(PROJECTS.map(function (p, i) {
    return {
      label: "Inspect Case Study: " + p.title,
      cat: p.org,
      run: function () { openCaseStudy(i); }
    };
  }));

  function renderCmdList(query) {
    if (!cmdList) return [];
    var q = (query || "").trim().toLowerCase();
    var filtered = COMMANDS.filter(function (c) {
      return !q || c.label.toLowerCase().indexOf(q) !== -1 || c.cat.toLowerCase().indexOf(q) !== -1;
    });
    if (cmdSelected >= filtered.length) cmdSelected = 0;
    cmdList.innerHTML = filtered.length ? filtered.map(function (c, i) {
      return '<li class="cmd-item" role="option" data-ci="' + i + '" aria-selected="' + (i === cmdSelected) + '">' +
        "<span>" + esc(c.label) + '</span><span class="cmd-cat">' + esc(c.cat) + "</span></li>";
    }).join("") : '<li class="cmd-item"><span>No matching commands</span></li>';
    return filtered;
  }

  var currentCmdItems = [];
  function openCmd() {
    if (!cmdDialog) return;
    cmdSelected = 0;
    if (cmdInput) cmdInput.value = "";
    currentCmdItems = renderCmdList("");
    cmdDialog.showModal();
    if (cmdInput) cmdInput.focus();
  }

  if (cmdDialog) {
    [$("#cmd-open"), $("#cmd-open-footer")].forEach(function (btn) {
      if (btn) btn.addEventListener("click", openCmd);
    });
    if ($("#cmd-close")) $("#cmd-close").addEventListener("click", function () { cmdDialog.close(); });
    cmdDialog.addEventListener("click", function (e) { if (e.target === cmdDialog) cmdDialog.close(); });
    if (cmdInput) {
      cmdInput.addEventListener("input", function () {
        cmdSelected = 0;
        currentCmdItems = renderCmdList(cmdInput.value);
      });
      cmdInput.addEventListener("keydown", function (e) {
        if (!currentCmdItems.length) return;
        if (e.key === "ArrowDown") {
          e.preventDefault();
          cmdSelected = (cmdSelected + 1) % currentCmdItems.length;
          currentCmdItems = renderCmdList(cmdInput.value);
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          cmdSelected = (cmdSelected - 1 + currentCmdItems.length) % currentCmdItems.length;
          currentCmdItems = renderCmdList(cmdInput.value);
        } else if (e.key === "Enter") {
          e.preventDefault();
          var picked = currentCmdItems[cmdSelected];
          cmdDialog.close();
          if (picked) picked.run();
        }
      });
    }
    if (cmdList) {
      cmdList.addEventListener("click", function (e) {
        var li = e.target.closest(".cmd-item");
        if (!li || li.dataset.ci === undefined) return;
        var picked = currentCmdItems[Number(li.dataset.ci)];
        cmdDialog.close();
        if (picked) picked.run();
      });
    }
  }

  document.addEventListener("keydown", function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdDialog && cmdDialog.open) cmdDialog.close();
      else openCmd();
    }
  });

  /* --------------------------------------------------------------------------
   * NAVIGATION, SCROLL SPY, AMBIENT MOOD & COMPOSER
   * ------------------------------------------------------------------------*/
  var nav = $("#nav");
  var menuBtn = $("#menu-toggle");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Copy buttons
  $$("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var val = btn.dataset.copy;
      copyText(val, val.indexOf("@") !== -1 ? "Copied email: " + val : "Copied command to clipboard");
    });
  });

  // Contact Inquiry Composer
  var composer = $("#contact-composer");
  if (composer) {
    function buildBrief() {
      var name = ($("#inq-name").value || "").trim() || "Colleague";
      var topic = $("#inq-topic").value;
      var msg = ($("#inq-msg").value || "").trim() || "Hello Saurabh, I would like to connect regarding your bioinformatics and HPC work.";
      return {
        subject: "[Portfolio] " + topic + " — " + name,
        body: "Hi Saurabh,\n\n" + msg + "\n\nBest regards,\n" + name
      };
    }
    composer.addEventListener("submit", function (e) {
      e.preventDefault();
      var b = buildBrief();
      window.location.href = "mailto:saurabhbobade3@gmail.com?subject=" + encodeURIComponent(b.subject) + "&body=" + encodeURIComponent(b.body);
    });
    if ($("#copy-brief")) {
      $("#copy-brief").addEventListener("click", function () {
        var b = buildBrief();
        copyText("Subject: " + b.subject + "\n\n" + b.body, "Inquiry note copied to clipboard");
      });
    }
  }

  // Scroll Spy, Ambient Mood & Progress Bars
  var navLinks = $$(".site-nav a");
  var sections = $$("section[id]");
  if ("IntersectionObserver" in window) {
    var secObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.id;
        var mood = entry.target.dataset.mood || "hero";
        root.setAttribute("data-ambient", mood);
        navLinks.forEach(function (a) {
          a.classList.toggle("on", a.getAttribute("href") === "#" + id);
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(function (sec) { secObserver.observe(sec); });

    if (!prefersReduced) {
      var revealObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          revealObs.unobserve(entry.target);
          entry.target.classList.add("in");
        });
      }, { threshold: 0.08 });
      $$("section h2, .sub, .acad-card, .job, .focus-tile, .cred-item, .brief-card").forEach(function (el) {
        el.classList.add("reveal");
        revealObs.observe(el);
      });
    }
  }

  var tlEl = $("#timeline");
  var scrollTicking = false;
  function updateScrollBars() {
    scrollTicking = false;
    var docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    var p = Math.max(0, Math.min(1, window.scrollY / docH));
    root.style.setProperty("--scroll-p", p.toFixed(4));
    if (tlEl) {
      var r = tlEl.getBoundingClientRect();
      var tp = Math.max(0.12, Math.min(1, (window.innerHeight * 0.68 - r.top) / Math.max(1, r.height)));
      root.style.setProperty("--tl-p", tp.toFixed(4));
    }
  }
  window.addEventListener("scroll", function () {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(updateScrollBars);
    }
  }, { passive: true });
  updateScrollBars();

  if ($("#yr")) $("#yr").textContent = String(new Date().getFullYear());
})();
