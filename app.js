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
   * THEME PALETTE, SYSTEM SYNC & TOGGLE
   * ------------------------------------------------------------------------*/
  var THEME_KEY = "sb-theme";
  var themeBtn = $("#theme-toggle");
  var themeLabel = $("#theme-label");
  var themeColorMeta = $("#theme-color-meta");
  var colorQuery = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  var themeCols = {};

  function getSavedTheme() {
    try {
      var saved = localStorage.getItem(THEME_KEY);
      return (saved === "light" || saved === "dark") ? saved : null;
    } catch (e) {
      return null;
    }
  }

  function readPalette() {
    var cs = getComputedStyle(root);
    var isDark = root.getAttribute("data-theme") !== "light";
    themeCols = {
      dark: isDark,
      bg: cs.getPropertyValue("--bg").trim() || (isDark ? "#0A0A0A" : "#F7F7F7"),
      surface: cs.getPropertyValue("--surface").trim() || (isDark ? "#171717" : "#FFFFFF"),
      elevated: cs.getPropertyValue("--surface-elevated").trim() || (isDark ? "#202020" : "#FFFFFF"),
      text: cs.getPropertyValue("--text").trim() || (isDark ? "#FFFFFF" : "#171717"),
      textSecondary: cs.getPropertyValue("--text-secondary").trim() || (isDark ? "#B8B8B8" : "#555555"),
      textMuted: cs.getPropertyValue("--text-muted").trim() || (isDark ? "#858585" : "#888888"),
      accent: cs.getPropertyValue("--accent").trim() || (isDark ? "#FF4D4D" : "#CF3030"),
      accentHover: cs.getPropertyValue("--accent-hover").trim() || (isDark ? "#FF7070" : "#A92323"),
      border: cs.getPropertyValue("--border").trim() || (isDark ? "#303030" : "#DEDEDE"),
      borderStrong: cs.getPropertyValue("--border-strong").trim() || (isDark ? "#4A4A4A" : "#BDBDBD")
    };
  }

  var onThemeCallbacks = [];
  function applyTheme(t) {
    root.setAttribute("data-theme", t);
    root.style.colorScheme = t;
    if (themeColorMeta) themeColorMeta.setAttribute("content", t === "light" ? "#F7F7F7" : "#0A0A0A");
    if (themeLabel) themeLabel.textContent = t === "dark" ? "Light" : "Dark";
    if (themeBtn) {
      themeBtn.setAttribute("aria-pressed", String(t === "light"));
      themeBtn.setAttribute("aria-label", t === "dark" ? "Switch to Paper White light theme" : "Switch to Noir dark theme");
      themeBtn.setAttribute("title", t === "dark" ? "Switch to Paper White (light)" : "Switch to Noir (dark)");
    }
    readPalette();
    onThemeCallbacks.forEach(function (fn) { fn(); });
  }

  var initialSaved = getSavedTheme();
  var systemPrefersDark = colorQuery ? colorQuery.matches : true;
  var initialTheme = initialSaved || (systemPrefersDark ? "dark" : "light");
  applyTheme(initialTheme);
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      root.classList.remove("no-theme-transition");
    });
  });

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
      showToast(next === "dark" ? "Noir dark theme active" : "Paper White light theme active");
    });
  }

  if (colorQuery) {
    var handleSystemThemeChange = function (e) {
      if (!getSavedTheme()) {
        applyTheme(e.matches ? "dark" : "light");
      }
    };
    if (typeof colorQuery.addEventListener === "function") {
      colorQuery.addEventListener("change", handleSystemThemeChange);
    } else if (typeof colorQuery.addListener === "function") {
      colorQuery.addListener(handleSystemThemeChange);
    }
  }

  /* --------------------------------------------------------------------------
   * SVG ARTWORK & INTERACTIVE PIPELINE DAG GENERATORS (Monochrome + Red)
   * ------------------------------------------------------------------------*/
  function renderArt(p, big) {
    var s = "";
    var i, j, x, y;
    var K = ["var(--accent)", "var(--text)", "var(--text-secondary)", "var(--border-strong)", "var(--border)"];
    var dl = function (n) { return ' style="animation-delay:' + (hash(n) * 2.8).toFixed(1) + 's"'; };

    var builders = {
      dna: function () {
        for (x = 12; x <= 348; x += 9) {
          var isSnp = x === 174;
          var y1 = 75 + Math.sin(x * 0.045) * 30;
          var y2 = 75 - Math.sin(x * 0.045) * 30;
          s += '<line x1="' + x + '" y1="' + y1.toFixed(1) + '" x2="' + x + '" y2="' + y2.toFixed(1) + '" stroke="' + (isSnp ? "var(--accent)" : "var(--text-secondary)") + '" stroke-opacity="' + (isSnp ? 1 : 0.36) + '" stroke-width="' + (isSnp ? 3 : 1.1) + '"/>';
        }
        [1, -1].forEach(function (d, idx) {
          var q = "";
          for (x = 0; x <= 360; x += 6) q += x + "," + (75 + d * Math.sin(x * 0.045) * 30).toFixed(1) + " ";
          s += '<polyline points="' + q + '" fill="none" stroke="' + (idx === 0 ? "var(--text)" : "var(--text-secondary)") + '" stroke-width="2.2"/>';
        });
        s += '<circle class="tw" cx="174" cy="75" r="18" fill="none" stroke="var(--accent)" stroke-width="1.6"/><text x="198" y="45" style="fill:var(--accent)">SNV LOCUS</text>';
      },
      rna: function () {
        for (i = 0; i < 8; i++) {
          for (j = 0; j < 22; j++) {
            var up = (j > 10 && i < 4) || (j <= 10 && i >= 4);
            var hot = (j > 14 && i < 2) || (j < 6 && i > 5);
            var op = (0.14 + 0.68 * hash(i * 31 + j) * (up ? 1 : 0.36)).toFixed(2);
            s += '<rect class="tw" x="' + (15 + j * 15) + '" y="' + (15 + i * 15) + '" width="12.5" height="12.5" rx="2.5" fill="' + (hot ? "var(--accent)" : "var(--text-secondary)") + '" fill-opacity="' + op + '"' + dl(i + j * 3) + '/>';
          }
        }
      },
      meta: function () {
        [[78, 62, 1], [186, 94, 0], [284, 52, 2], [148, 32, 3]].forEach(function (c, n) {
          var isFocal = c[2] === 0;
          s += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="38" fill="none" stroke="' + (isFocal ? "var(--accent)" : "var(--text-secondary)") + '" stroke-opacity="' + (isFocal ? 0.85 : 0.38) + '" stroke-dasharray="3 4"/>';
          for (i = 0; i < 9; i++) {
            var a = hash(i + n * 9) * 6.283;
            var d = hash(i * 3 + n) * 28;
            s += '<circle class="tw" cx="' + (c[0] + Math.cos(a) * d).toFixed(0) + '" cy="' + (c[1] + Math.sin(a) * d).toFixed(0) + '" r="' + (2.8 + hash(i + n) * 4).toFixed(1) + '" fill="' + K[c[2]] + '" fill-opacity="' + (isFocal ? 0.9 : 0.72) + '"' + dl(i + n * 5) + '/>';
          }
        });
        for (i = 0; i < 14; i++) {
          s += '<circle cx="' + (14 + hash(i + 70) * 332).toFixed(0) + '" cy="' + (10 + hash(i + 90) * 130).toFixed(0) + '" r="2" fill="var(--text-muted)" fill-opacity="0.45"/>';
        }
      },
      amp: function () {
        for (i = 0; i < 8; i++) {
          var ps = [], tot = 0, y0 = 15;
          for (j = 0; j < 5; j++) { ps.push(0.15 + hash(i * 5 + j)); tot += ps[j]; }
          for (j = 0; j < 5; j++) {
            var h = 120 * ps[j] / tot;
            var fillCol = j === 0 ? "var(--accent)" : (j === 1 ? "var(--text)" : "var(--text-secondary)");
            var fillOp = j === 0 ? 0.92 : (j < 3 ? 0.65 : 0.25);
            s += '<rect x="' + (18 + i * 42) + '" y="' + y0.toFixed(1) + '" width="30" height="' + (h - 2).toFixed(1) + '" rx="2" fill="' + fillCol + '" fill-opacity="' + fillOp + '"/>';
            y0 += h;
          }
        }
      },
      prot: function () {
        var q = "";
        for (x = 16; x <= 208; x += 5) q += x + "," + (75 + Math.sin(x * 0.16) * 26).toFixed(1) + " ";
        s += '<polyline points="' + q + '" fill="none" stroke="var(--text-secondary)" stroke-width="11" stroke-opacity="0.22" stroke-linecap="round"/><polyline points="' + q + '" fill="none" stroke="var(--text)" stroke-width="2.6" stroke-linecap="round"/>';
        [40, 75, 110].forEach(function (yy, k) {
          var col = k === 0 ? "var(--accent)" : "var(--text-secondary)";
          var op = k === 0 ? 0.9 : (0.35 + k * 0.2);
          s += '<polygon points="232,' + (yy - 7) + ' 318,' + (yy - 7) + ' 318,' + (yy - 13) + ' 344,' + yy + ' 318,' + (yy + 13) + ' 318,' + (yy + 7) + ' 232,' + (yy + 7) + '" fill="' + col + '" fill-opacity="' + op + '"/>';
        });
        s += '<path class="e e-accent" d="M208 ' + (75 + Math.sin(208 * 0.16) * 26).toFixed(1) + ' Q220 58 232 40"/>';
      },
      md: function () {
        var W = [[92, 76], [250, 58], [198, 114]];
        W.forEach(function (w) {
          for (i = 1; i < 5; i++) {
            s += '<ellipse cx="' + w[0] + '" cy="' + w[1] + '" rx="' + (i * 16) + '" ry="' + (i * 10) + '" fill="none" stroke="var(--text-secondary)" stroke-opacity="' + (0.58 - i * 0.1) + '"/>';
          }
        });
        s += '<path class="e e-accent" d="M92 76C122 15 190 34 250 58"/><path class="e" d="M250 58C266 104 235 124 198 114"/><path class="e" d="M198 114C148 138 100 120 92 76"/>';
        W.forEach(function (w, idx) {
          s += '<circle class="tw" cx="' + w[0] + '" cy="' + w[1] + '" r="5" fill="' + (idx === 1 ? "var(--accent)" : "var(--text)") + '"/>';
        });
      },
      bed: function () {
        for (i = 0; i < 5; i++) {
          y = 22 + i * 26;
          s += '<line x1="14" y1="' + y + '" x2="346" y2="' + y + '" stroke="var(--border-strong)" stroke-opacity="0.6"/>';
          x = 14 + hash(i) * 40;
          var segIdx = 0;
          while (x < 328) {
            var w = 10 + hash(x + i) * 38;
            var isHit = (i === 2 && segIdx === 1) || (i === 1 && segIdx === 2);
            s += '<rect class="tw" x="' + x.toFixed(0) + '" y="' + (y - 6) + '" width="' + w.toFixed(0) + '" height="12" rx="2.5" fill="' + (isHit ? "var(--accent)" : "var(--text-secondary)") + '" fill-opacity="' + (isHit ? 0.95 : 0.68) + '"' + dl(x + i) + '/>';
            x += w + 20 + hash(x * 3 + i) * 68;
            segIdx++;
          }
        }
      },
      viz: function () {
        s += '<line x1="14" y1="132" x2="350" y2="132" stroke="var(--border-strong)"/><line x1="14" y1="54" x2="350" y2="54" stroke="var(--accent)" stroke-opacity="0.7" stroke-dasharray="4 4"/>';
        for (i = 0; i < 126; i++) {
          var peak = (i > 39 && i < 44) || (i > 90 && i < 95);
          var h = 12 + hash(i) * hash(i + 9) * 58 + (peak ? 42 : 0);
          s += '<circle class="tw" cx="' + (16 + i * 2.6).toFixed(1) + '" cy="' + (132 - h).toFixed(1) + '" r="' + (peak ? 2.8 : 2.1) + '" fill="' + (peak ? "var(--accent)" : "var(--text-secondary)") + '" fill-opacity="' + (peak ? 1 : 0.65) + '"' + dl(i * 7) + '/>';
        }
      },
      sea: function () {
        [0, 1, 2].forEach(function (k) {
          var q = "";
          for (x = 0; x <= 360; x += 6) q += x + "," + (36 + k * 16 + Math.sin(x * 0.035 + k) * 8).toFixed(1) + " ";
          s += '<polyline points="' + q + '" fill="none" stroke="' + (k === 0 ? "var(--text)" : "var(--text-secondary)") + '" stroke-width="2" stroke-opacity="' + (0.85 - k * 0.24) + '"/>';
        });
        for (i = 0; i < 28; i++) {
          var isRed = i % 7 === 0;
          s += '<circle class="tw" cx="' + (14 + hash(i) * 332).toFixed(0) + '" cy="' + (94 + hash(i + 50) * 44).toFixed(0) + '" r="' + (2 + hash(i + 9) * 4).toFixed(1) + '" fill="' + (isRed ? "var(--accent)" : "var(--text-secondary)") + '" fill-opacity="' + (isRed ? 0.95 : 0.62) + '"' + dl(i) + '/>';
        }
      }
    };

    builders[p.art]();
    return '<svg viewBox="0 0 360 150" class="art' + (big ? " big" : "") + '" role="img" aria-label="' + esc(p.title) + ' illustration">' + s + "</svg>";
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

    return '<svg viewBox="0 0 ' + W + " " + H + '" class="g big" role="img" aria-label="' + esc(p.title) + ' interactive workflow DAG">' + edgesSvg + nodesSvg + "</svg>";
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
      return '<button class="proj spotlight reveal in' + singleCls + '" type="button" data-i="' + idx + '"' + spanAttr + ">" +
        '<div class="pv">' + renderArt(p, false) + "</div>" +
        '<div class="proj-top mono"><span>' + esc(p.org) + "</span><span>" + String(idx + 1).padStart(2, "0") + "</span></div>" +
        "<h3>" + esc(p.title) + "</h3>" +
        "<p>" + esc(p.k) + "</p>" +
        '<div class="proj-foot"><div class="proj-tags-mini">' + topTags + '</div><span class="proj-open mono">Inspect →</span></div>' +
        "</button>";
    }).join("");
    bindSpotlights();
  }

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

  function openCaseStudy(idx) {
    var p = PROJECTS[idx];
    if (!p || !csDialog || !csBody) return;
    activeProjIndex = idx;
    if (csKicker) {
      csKicker.textContent = p.org.toUpperCase() + " · CASE STUDY " + String(idx + 1).padStart(2, "0");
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
      '<div class="dag-inspector" id="dag-inspector"><strong>' + esc(firstNode) + "</strong><span>" + esc(firstDoc) + "</span></div>" +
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
    var seqMode = "dna";
    var rotMode = "spin";
    var heroPaused = false;
    var yawOffset = 0, dragPitch = 0, pitchCurrent = 0.14;
    var dragging = false, movedDuringDrag = false, downX = 0, downY = 0, lastX = 0, lastY = 0;
    var hoverX = -99, hoverY = -99;
    var pinnedBp = -1, pinnedRack = -1;
    var snvIndex = -1, snvPulse = -1;

    var PAYLOADS = {
      dna: {
        title: "BRCA1 · DNA",
        stageLabel: "HELIX // CLUSTER BRIDGE · BRCA1",
        letters: ["A", "T", "G", "C"],
        seq: [0, 2, 1, 3, 2, 0, 3, 1, 2, 2, 0, 1, 3, 2, 1, 0, 3, 3, 2, 0, 1, 2, 3, 0, 1, 2, 3, 1, 0, 2],
        packets: ["FASTQ", "BAM", "VCF"],
        racks: [
          { name: "01 INGEST", sub: "QC / TRIM", blades: ["FastQC", "fastp", "TrimGal", "MultiQC"] },
          { name: "02 ALIGN", sub: "CALL / VAR", blades: ["BWA-MEM", "SAMtools", "GATK", "bcftools"] },
          { name: "03 SLURM", sub: "ICE CLOUD", blades: ["Docker", "Apptainer", "VEP", "SnpEff"] }
        ]
      },
      rna: {
        title: "TP53 · RNA",
        stageLabel: "TRANSCRIPTOME // CLUSTER · TP53",
        letters: ["A", "U", "G", "C"],
        seq: [2, 0, 3, 1, 2, 3, 0, 2, 1, 3, 2, 0, 1, 3, 2, 2, 0, 1, 3, 0, 2, 1, 3, 2, 0, 3, 1, 2, 0, 3],
        packets: ["FASTQ", "STAR", "TPM"],
        racks: [
          { name: "01 QC", sub: "READS", blades: ["FastQC", "fastp", "Seqtk", "MultiQC"] },
          { name: "02 SPLICE", sub: "COUNTS", blades: ["STAR", "RSEM", "featCnt", "TPM"] },
          { name: "03 DE-SEQ", sub: "ICE CLOUD", blades: ["DESeq2", "Apptainer", "DAG", "Trace"] }
        ]
      },
      mag: {
        title: "MMIP · MAG",
        stageLabel: "METAGENOME // PORTAL · MMIP",
        letters: ["A", "T", "G", "C"],
        seq: [3, 2, 0, 1, 3, 2, 2, 1, 0, 3, 1, 2, 0, 3, 2, 1, 0, 2, 3, 1, 2, 0, 3, 2, 1, 3, 0, 2, 1, 3],
        packets: ["READS", "CONTIG", "MAG"],
        racks: [
          { name: "01 FILTER", sub: "TAXONOMY", blades: ["fastp", "Seqtk", "Kraken2", "QIIME2"] },
          { name: "02 ASSEMBLE", sub: "BINNING", blades: ["MEGAHIT", "SPAdes", "Contig", "Binning"] },
          { name: "03 PORTAL", sub: "NIOT HPC", blades: ["CheckM", "GTDB-Tk", "Prokka", "SLURM"] }
        ]
      }
    };

    var ROT_MODES = {
      spin: { name: "HELICAL SPIN", speed: 0.00078, pitch: 0.14 },
      tilted: { name: "TILTED 3D", speed: 0.00062, pitch: 0.54 },
      axial: { name: "AXIAL WHEEL", speed: 0.00086, pitch: 1.24 },
      reverse: { name: "COUNTER-SPIN", speed: -0.00078, pitch: 0.18 }
    };

    function sizeHero() {
      HW = heroCanvas.clientWidth || 500;
      HH = heroCanvas.clientHeight || 420;
      heroCanvas.width = HW * dpr;
      heroCanvas.height = HH * dpr;
      hx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function baseColor(b, isAccent) {
      if (isAccent) return themeCols.accent;
      if (b === 0) return themeCols.text;
      if (b === 1 || b === 2) return themeCols.textSecondary;
      return themeCols.textMuted;
    }

    var simTime = 0, lastTick = 0;
    var lastBpText = "", lastRotText = "";
    var rackBoxes = [];
    var projectedBps = [];

    function drawHero(now) {
      if (!lastTick) lastTick = now;
      var dt = Math.min(50, now - lastTick);
      lastTick = now;

      var rotCfg = ROT_MODES[rotMode] || ROT_MODES.spin;
      var payload = PAYLOADS[seqMode] || PAYLOADS.dna;
      var SEQ = payload.seq;
      var NB = SEQ.length;

      if (!heroPaused && !prefersReduced) {
        simTime += dt * (rotCfg.speed / 0.00078);
        if (snvPulse >= 0) {
          snvPulse += dt * 0.00085;
          if (snvPulse > 1.25) snvPulse = -1;
        }
      }

      var targetPitch = Math.max(-1.35, Math.min(1.35, rotCfg.pitch + dragPitch));
      pitchCurrent += (targetPitch - pitchCurrent) * (prefersReduced ? 1 : 0.12);

      var T = simTime;
      var yaw = yawOffset + (prefersReduced ? 0.55 : T * 0.00078);
      var showHelix = heroMode !== "cluster";
      var showCluster = heroMode !== "helix";

      hx.clearRect(0, 0, HW, HH);

      // Subtle technical grid
      hx.strokeStyle = themeCols.border;
      hx.globalAlpha = themeCols.dark ? 0.45 : 0.58;
      hx.lineWidth = 1;
      hx.beginPath();
      for (var gx = 28; gx < HW; gx += 40) { hx.moveTo(gx, 0); hx.lineTo(gx, HH); }
      for (var gy = 28; gy < HH; gy += 40) { hx.moveTo(0, gy); hx.lineTo(HW, gy); }
      hx.stroke();

      // Update stage title
      var stageTitleEl = $("#hero-stage-title");
      if (stageTitleEl) {
        var desiredTitle = heroMode === "cluster"
          ? "HPC CLUSTER // " + payload.title
          : (heroMode === "helix" ? "3D MOLECULAR HELIX // " + payload.title : payload.stageLabel);
        if (stageTitleEl.textContent !== desiredTitle) stageTitleEl.textContent = desiredTitle;
      }

      // Compute 3D DNA Geometry
      var cx = heroMode === "bridge" ? HW * 0.27 : HW * 0.5;
      var cy = HH * 0.49;
      var R = heroMode === "bridge" ? Math.min(HW * 0.115, 58) : Math.min(HW * 0.19, 96);
      var helixH = HH * 0.78;
      var cp = Math.cos(pitchCurrent), sp = Math.sin(pitchCurrent);
      var focal = 560;

      var s1 = [], s2 = [], bpList = [];
      projectedBps = [];
      for (var i = 0; i < NB; i++) {
        var theta = yaw + i * 0.52;
        var ly = (i / (NB - 1) - 0.5) * helixH;
        var lx = Math.cos(theta) * R;
        var lz = Math.sin(theta) * R;

        var ry1 = ly * cp - lz * sp;
        var rz1 = ly * sp + lz * cp;
        var p1 = focal / (focal - rz1);
        var pt1 = { x: cx + lx * p1, y: cy + ry1 * p1, z: rz1, p: p1 };

        var ry2 = ly * cp + lz * sp;
        var rz2 = ly * sp - lz * cp;
        var p2 = focal / (focal - rz2);
        var pt2 = { x: cx - lx * p2, y: cy + ry2 * p2, z: rz2, p: p2 };

        s1.push(pt1);
        s2.push(pt2);
        bpList.push({
          idx: i,
          a: pt1,
          b: pt2,
          avgZ: (rz1 + rz2) * 0.5,
          zNorm: (Math.sin(theta) + 1) * 0.5,
          code: SEQ[i]
        });
        projectedBps.push({ idx: i, x1: pt1.x, y1: pt1.y, x2: pt2.x, y2: pt2.y, ym: (pt1.y + pt2.y) * 0.5 });
      }

      // Compute Cluster Rack Boxes & Hover Hit Test
      rackBoxes = [];
      var hoveredRack = -1;
      if (showCluster) {
        var rxStart = heroMode === "bridge" ? HW * 0.53 : HW * 0.10;
        var areaW = heroMode === "bridge" ? HW * 0.43 : HW * 0.80;
        var rg = Math.max(8, areaW * 0.04);
        var rw = (areaW - rg * 2) / 3;
        var rTop = HH * 0.13;
        var rH = HH * 0.72;

        for (var r = 0; r < 3; r++) {
          var rxPos = rxStart + r * (rw + rg);
          var box = { idx: r, x: rxPos, y: rTop, w: rw, h: rH, info: payload.racks[r] };
          rackBoxes.push(box);
          if (hoverX >= rxPos && hoverX <= rxPos + rw && hoverY >= rTop && hoverY <= rTop + rH) {
            hoveredRack = r;
          }
        }
      }
      var activeRack = pinnedRack >= 0 ? pinnedRack : hoveredRack;

      // Hit Test Base Pairs
      var hoveredBp = -1, bestDist = 16;
      if (showHelix && hoveredRack < 0) {
        for (var hbi = 0; hbi < projectedBps.length; hbi++) {
          var pb = projectedBps[hbi];
          var minX = Math.min(pb.x1, pb.x2) - 14;
          var maxX = Math.max(pb.x1, pb.x2) + 14;
          var d = Math.abs(hoverY - pb.ym);
          if (hoverX >= minX && hoverX <= maxX && d < bestDist) {
            bestDist = d;
            hoveredBp = pb.idx;
          }
        }
      }
      var activeBp = pinnedBp >= 0 ? pinnedBp : hoveredBp;

      // Draw Bridge Bus & Labeled Packets (between DNA and Cluster)
      if (heroMode === "bridge" && rackBoxes.length === 3) {
        var targetRack = rackBoxes[0];
        var bladeStep = (targetRack.h - 36) / 4;
        for (var k = 0; k < 8; k++) {
          var bpIdx = Math.min(NB - 1, Math.round(2 + k * ((NB - 4) / 7)));
          var srcPt = bpList[bpIdx];
          var xStart = Math.max(srcPt.a.x, srcPt.b.x) + 10;
          var yStart = (srcPt.a.y + srcPt.b.y) * 0.5;
          var bladeIdx = k % 4;
          var yEnd = targetRack.y + 28 + bladeIdx * bladeStep + (bladeStep - 6) * 0.5;
          var xEnd = targetRack.x;
          var xm = (xStart + xEnd) * 0.5;

          var isHotLink = (activeBp === bpIdx) || (snvIndex === bpIdx) || (activeRack === 0);
          hx.strokeStyle = isHotLink ? themeCols.accent : themeCols.borderStrong;
          hx.globalAlpha = isHotLink ? 0.72 : 0.34;
          hx.lineWidth = isHotLink ? 1.6 : 1;
          hx.beginPath();
          hx.moveTo(xStart, yStart);
          hx.bezierCurveTo(xm, yStart, xm, yEnd, xEnd, yEnd);
          hx.stroke();

          var prog = prefersReduced ? 0.5 : (Math.abs(T) * 0.00048 + k * 0.14) % 1;
          var inv = 1 - prog;
          var px = inv*inv*inv*xStart + 3*inv*inv*prog*xm + 3*inv*prog*prog*xm + prog*prog*prog*xEnd;
          var py = inv*inv*inv*yStart + 3*inv*inv*prog*yStart + 3*inv*prog*prog*yEnd + prog*prog*prog*yEnd;
          var isRedPacket = k % 3 === 0 || snvIndex === bpIdx;
          hx.globalAlpha = 0.95;
          hx.fillStyle = isRedPacket ? themeCols.accent : themeCols.text;
          hx.beginPath();
          hx.arc(px, py, isRedPacket ? 2.6 : 2.1, 0, Math.PI * 2);
          hx.fill();

          if (k === 1 || k === 4 || k === 7) {
            var pLbl = payload.packets[k === 1 ? 0 : (k === 4 ? 1 : 2)];
            hx.globalAlpha = 0.78;
            hx.fillStyle = themeCols.textSecondary;
            hx.font = '8.5px "JetBrains Mono", monospace';
            hx.fillText(pLbl, px + 5, py - 5);
          }
        }

        // Cross-rack optical fiber connections (01 -> 02 -> 03)
        for (var cr = 0; cr < 2; cr++) {
          var rA = rackBoxes[cr], rB = rackBoxes[cr + 1];
          for (var bRow = 0; bRow < 4; bRow++) {
            var cyLink = rA.y + 28 + bRow * bladeStep + (bladeStep - 6) * 0.5;
            hx.globalAlpha = 0.4;
            hx.strokeStyle = (snvPulse >= 0 && cr === 0) ? themeCols.accent : themeCols.borderStrong;
            hx.lineWidth = 1.2;
            hx.beginPath();
            hx.moveTo(rA.x + rA.w, cyLink);
            hx.lineTo(rB.x, cyLink);
            hx.stroke();
          }
        }

        // Animated SNV Alert Pulse shooting from mutated base across racks
        if (snvPulse >= 0 && snvIndex >= 0 && snvIndex < bpList.length) {
          var snvPt = bpList[snvIndex];
          var sx0 = Math.max(snvPt.a.x, snvPt.b.x) + 8;
          var sy0 = (snvPt.a.y + snvPt.b.y) * 0.5;
          var tx3 = rackBoxes[2].x + rackBoxes[2].w * 0.5;
          var ty3 = rackBoxes[2].y + rackBoxes[2].h * 0.62;
          var spProg = Math.min(1, snvPulse);
          var spX = sx0 + (tx3 - sx0) * spProg;
          var spY = sy0 + (ty3 - sy0) * spProg;
          hx.globalAlpha = 0.95;
          hx.fillStyle = themeCols.accent;
          hx.beginPath();
          hx.arc(spX, spY, 4.5, 0, Math.PI * 2);
          hx.fill();
          hx.strokeStyle = themeCols.accent;
          hx.lineWidth = 1.4;
          hx.beginPath();
          hx.arc(spX, spY, 9, 0, Math.PI * 2);
          hx.stroke();
          hx.font = '9.5px "JetBrains Mono", monospace';
          hx.fillText("SNV -> VEP", spX + 10, spY - 6);
        }
      }

      // Draw Named Cluster Racks & Blades
      if (showCluster) {
        rackBoxes.forEach(function (box, rIdx) {
          var isSelected = activeRack === rIdx;
          var snvStageHit = snvPulse >= 0 && ((snvPulse > 0.35 && rIdx === 1) || (snvPulse > 0.72 && rIdx === 2));
          hx.globalAlpha = 1;
          hx.fillStyle = themeCols.surface;
          hx.strokeStyle = (isSelected || snvStageHit) ? themeCols.accent : themeCols.borderStrong;
          hx.lineWidth = (isSelected || snvStageHit) ? 1.8 : 1.1;
          hx.beginPath();
          if (typeof hx.roundRect === "function") hx.roundRect(box.x, box.y, box.w, box.h, 8);
          else hx.rect(box.x, box.y, box.w, box.h);
          hx.fill();
          hx.stroke();

          // Rack Header
          hx.fillStyle = (isSelected || snvStageHit) ? themeCols.accent : themeCols.text;
          hx.font = '600 9.5px "JetBrains Mono", monospace';
          hx.fillText(box.info.name, box.x + 8, box.y + 15);
          hx.fillStyle = themeCols.textMuted;
          hx.font = '8.5px "JetBrains Mono", monospace';
          hx.fillText(box.info.sub, box.x + 8, box.y - 6);

          // 4 Named Workload Blades per rack
          var bStep = (box.h - 34) / 4;
          for (var b = 0; b < 4; b++) {
            var by = box.y + 26 + b * bStep;
            var bh = bStep - 7;
            var load = prefersReduced ? 0.7 : 0.32 + 0.64 * ((Math.sin(Math.abs(T) * 0.0022 + rIdx * 2.1 + b * 1.6) + 1) * 0.5);
            var hotBlade = (rIdx === 1 && b === 2 && snvIndex >= 0) || (rIdx === 2 && b === 2 && snvPulse > 0.7) || (rIdx + b) % 5 === 0;

            hx.globalAlpha = 0.85;
            hx.fillStyle = themeCols.elevated;
            hx.strokeStyle = themeCols.border;
            hx.lineWidth = 1;
            hx.fillRect(box.x + 6, by, box.w - 12, bh);
            hx.strokeRect(box.x + 6, by, box.w - 12, bh);

            // Blade Name
            hx.globalAlpha = 0.92;
            hx.fillStyle = hotBlade ? themeCols.accent : themeCols.text;
            hx.font = '9px "JetBrains Mono", monospace';
            hx.fillText(box.info.blades[b], box.x + 11, by + Math.min(15, bh * 0.46));

            // CPU/GPU Telemetry Bar
            hx.globalAlpha = 0.25;
            hx.fillStyle = themeCols.textMuted;
            hx.fillRect(box.x + 11, by + bh - 10, box.w - 28, 3);
            hx.globalAlpha = 0.95;
            hx.fillStyle = hotBlade ? themeCols.accent : themeCols.textSecondary;
            hx.fillRect(box.x + 11, by + bh - 10, (box.w - 28) * load, 3);

            // Status LED
            hx.fillStyle = hotBlade ? themeCols.accent : themeCols.text;
            hx.beginPath();
            hx.arc(box.x + box.w - 12, by + 11, 2.2, 0, Math.PI * 2);
            hx.fill();
          }
        });
      }

      // Draw Depth-Sorted 3D DNA Double Helix
      if (showHelix) {
        // Back-half strands first (behind rungs)
        for (var seg = 0; seg < NB - 1; seg++) {
          var a1 = s1[seg], a2 = s1[seg + 1];
          var b1 = s2[seg], b2 = s2[seg + 1];
          if ((a1.z + a2.z) * 0.5 < 0) {
            hx.globalAlpha = 0.34;
            hx.strokeStyle = themeCols.textSecondary;
            hx.lineWidth = 2.2 * a1.p;
            hx.beginPath(); hx.moveTo(a1.x, a1.y); hx.lineTo(a2.x, a2.y); hx.stroke();
          }
          if ((b1.z + b2.z) * 0.5 < 0) {
            hx.globalAlpha = 0.28;
            hx.strokeStyle = themeCols.textMuted;
            hx.lineWidth = 2 * b1.p;
            hx.beginPath(); hx.moveTo(b1.x, b1.y); hx.lineTo(b2.x, b2.y); hx.stroke();
          }
        }

        // Depth-sorted Base Pairs (2 vs 3 H-bonds, purine/pyrimidine sizes, letter labels)
        var sortedBps = bpList.slice().sort(function (u, v) { return u.avgZ - v.avgZ; });
        sortedBps.forEach(function (bp) {
          var isSnv = bp.idx === snvIndex;
          var isActive = bp.idx === activeBp || isSnv;
          var l1 = payload.letters[bp.code];
          var l2 = payload.letters[bp.code ^ 1];
          var isTripleH = (bp.code === 2 || bp.code === 3); // G≡C has 3 H-bonds, A=T/U has 2
          var mx = (bp.a.x + bp.b.x) * 0.5;
          var my = (bp.a.y + bp.b.y) * 0.5;
          var dx = bp.b.x - bp.a.x, dy = bp.b.y - bp.a.y;
          var len = Math.hypot(dx, dy) || 1;
          var nx = -dy / len, ny = dx / len; // perpendicular vector for H-bond lines

          // Sugar-phosphate arms
          hx.globalAlpha = isActive ? 1 : (0.34 + 0.58 * ((bp.avgZ / R + 1) * 0.5));
          hx.lineWidth = isActive ? 2.2 : 1.5;
          hx.strokeStyle = baseColor(bp.code, isActive);
          hx.beginPath(); hx.moveTo(bp.a.x, bp.a.y); hx.lineTo(mx - dx * 0.14, my - dy * 0.14); hx.stroke();
          hx.strokeStyle = baseColor(bp.code ^ 1, isActive);
          hx.beginPath(); hx.moveTo(bp.b.x, bp.b.y); hx.lineTo(mx + dx * 0.14, my + dy * 0.14); hx.stroke();

          // Hydrogen Bonds in center (2 for A=T/U, 3 for G≡C)
          var offsets = isTripleH ? [-2.6, 0, 2.6] : [-1.5, 1.5];
          hx.strokeStyle = isActive ? themeCols.accent : themeCols.textMuted;
          hx.lineWidth = 1;
          hx.setLineDash([2, 2]);
          offsets.forEach(function (off) {
            hx.beginPath();
            hx.moveTo(mx - dx * 0.12 + nx * off, my - dy * 0.12 + ny * off);
            hx.lineTo(mx + dx * 0.12 + nx * off, my + dy * 0.12 + ny * off);
            hx.stroke();
          });
          hx.setLineDash([]);

          // Nucleotide Nodes (Purines A/G slightly larger than Pyrimidines T/U/C)
          var r1 = ((bp.code === 0 || bp.code === 2) ? 4.4 : 3.5) * bp.a.p;
          var r2 = (((bp.code ^ 1) === 0 || (bp.code ^ 1) === 2) ? 4.4 : 3.5) * bp.b.p;
          if (isActive) { r1 += 1.6; r2 += 1.6; }

          hx.fillStyle = baseColor(bp.code, isActive);
          hx.beginPath(); hx.arc(bp.a.x, bp.a.y, r1, 0, Math.PI * 2); hx.fill();
          hx.fillStyle = baseColor(bp.code ^ 1, isActive);
          hx.beginPath(); hx.arc(bp.b.x, bp.b.y, r2, 0, Math.PI * 2); hx.fill();

          // Nucleotide Letter Labels when front-facing or active (A, T/U, G, C)
          if (isActive || (bp.idx % 2 === 0 && Math.abs(dx) > R * 0.45)) {
            hx.globalAlpha = isActive ? 1 : 0.82;
            hx.fillStyle = isActive ? themeCols.accent : themeCols.textSecondary;
            hx.font = (isActive ? '600 9.5px' : '8.5px') + ' "JetBrains Mono", monospace';
            hx.textAlign = "center";
            hx.fillText(l1, bp.a.x + (bp.a.x >= cx ? 11 : -11), bp.a.y + 3);
            hx.fillText(l2, bp.b.x + (bp.b.x >= cx ? 11 : -11), bp.b.y + 3);
            hx.textAlign = "left";
          }

          // SNV Reticle
          if (isSnv) {
            hx.globalAlpha = 1;
            hx.strokeStyle = themeCols.accent;
            hx.lineWidth = 1.4;
            hx.beginPath(); hx.arc(mx, my, 12, 0, Math.PI * 2); hx.stroke();
          }
        });

        // Front-half strands on top
        for (var segF = 0; segF < NB - 1; segF++) {
          var fa1 = s1[segF], fa2 = s1[segF + 1];
          var fb1 = s2[segF], fb2 = s2[segF + 1];
          if ((fa1.z + fa2.z) * 0.5 >= 0) {
            hx.globalAlpha = 0.94;
            hx.strokeStyle = themeCols.text;
            hx.lineWidth = 2.6 * fa1.p;
            hx.beginPath(); hx.moveTo(fa1.x, fa1.y); hx.lineTo(fa2.x, fa2.y); hx.stroke();
          }
          if ((fb1.z + fb2.z) * 0.5 >= 0) {
            hx.globalAlpha = 0.85;
            hx.strokeStyle = themeCols.textSecondary;
            hx.lineWidth = 2.3 * fb1.p;
            hx.beginPath(); hx.moveTo(fb1.x, fb1.y); hx.lineTo(fb2.x, fb2.y); hx.stroke();
          }
        }

        // 5' and 3' Polarity Badges
        hx.globalAlpha = 0.85;
        hx.fillStyle = themeCols.accent;
        hx.font = '600 9.5px "JetBrains Mono", monospace';
        hx.fillText("5'", s1[0].x - 16, s1[0].y - 6);
        hx.fillText("3'", s1[NB - 1].x - 16, s1[NB - 1].y + 12);
        hx.fillStyle = themeCols.textSecondary;
        hx.fillText("3'", s2[0].x + 10, s2[0].y - 6);
        hx.fillText("5'", s2[NB - 1].x + 10, s2[NB - 1].y + 12);
      }

      // Live Top-Right Telemetry & Bottom-Right Rotation Readout (throttled DOM updates)
      var bpMsg = "";
      if (activeRack >= 0 && rackBoxes[activeRack]) {
        var rk = rackBoxes[activeRack].info;
        bpMsg = (pinnedRack >= 0 ? "[PINNED] " : "") + rk.name + " · " + rk.blades.join(" / ");
      } else if (activeBp >= 0 && activeBp < NB) {
        var bVal = SEQ[activeBp];
        var bL1 = payload.letters[bVal], bL2 = payload.letters[bVal ^ 1];
        var hb = (bVal === 2 || bVal === 3) ? "3 H-BONDS" : "2 H-BONDS";
        var bondSym = (bVal === 2 || bVal === 3) ? "≡" : "=";
        var snvFlag = activeBp === snvIndex ? " · SNV MUTATION" : "";
        bpMsg = (pinnedBp >= 0 ? "[PIN] " : "") + bL1 + bondSym + bL2 + " · " + hb + " · BP " + (activeBp + 1) + snvFlag;
      } else if (snvIndex >= 0) {
        bpMsg = "SNV DETECTED AT BP " + (snvIndex + 1) + " · GATK -> VEP";
      } else {
        bpMsg = heroMode === "cluster"
          ? "HOVER OR CLICK A RACK BLADE"
          : "HOVER BASE PAIR OR NODE · CLICK TO PIN";
      }

      if (bpMsg !== lastBpText) {
        lastBpText = bpMsg;
        var readoutEl = $("#hero-bp-readout");
        if (readoutEl) readoutEl.textContent = bpMsg;
      }

      var yawDeg = Math.round(((yaw * 180 / Math.PI) % 360 + 360) % 360);
      var pitchDeg = Math.round(pitchCurrent * 180 / Math.PI);
      var rotStateName = heroPaused ? "PAUSED" : rotCfg.name;
      var rotText = rotStateName + " · YAW " + String(yawDeg).padStart(3, "0") + "° · PITCH " + (pitchDeg >= 0 ? "+" : "") + pitchDeg + "°";
      if (rotText !== lastRotText) {
        lastRotText = rotText;
        var rotEl = $("#hero-rot-readout");
        if (rotEl) rotEl.textContent = rotText;
      }

      hx.globalAlpha = 1;
    }

    heroCanvas.addEventListener("pointermove", function (e) {
      var r = heroCanvas.getBoundingClientRect();
      hoverX = e.clientX - r.left;
      hoverY = e.clientY - r.top;
      if (dragging) {
        var dx = e.clientX - lastX;
        var dy = e.clientY - lastY;
        if (Math.hypot(e.clientX - downX, e.clientY - downY) > 4) movedDuringDrag = true;
        yawOffset += dx * 0.011;
        dragPitch = Math.max(-1.2, Math.min(1.2, dragPitch + dy * 0.008));
        lastX = e.clientX;
        lastY = e.clientY;
      }
      if (prefersReduced || heroPaused) drawHero(performance.now());
    });
    heroCanvas.addEventListener("pointerdown", function (e) {
      dragging = true;
      movedDuringDrag = false;
      downX = lastX = e.clientX;
      downY = lastY = e.clientY;
      if (heroCanvas.setPointerCapture) heroCanvas.setPointerCapture(e.pointerId);
    });
    ["pointerup", "pointercancel"].forEach(function (ev) {
      heroCanvas.addEventListener(ev, function (e) {
        if (ev === "pointerup" && dragging && !movedDuringDrag) {
          // Click-to-pin base pair or cluster rack
          var r = heroCanvas.getBoundingClientRect();
          var cxClick = e.clientX - r.left, cyClick = e.clientY - r.top;
          var clickedRack = -1;
          rackBoxes.forEach(function (box, idx) {
            if (cxClick >= box.x && cxClick <= box.x + box.w && cyClick >= box.y && cyClick <= box.y + box.h) clickedRack = idx;
          });
          if (clickedRack >= 0) {
            pinnedRack = pinnedRack === clickedRack ? -1 : clickedRack;
            pinnedBp = -1;
          } else if (heroMode !== "cluster") {
            var hit = -1, dMin = 16;
            projectedBps.forEach(function (pb) {
              var d = Math.abs(cyClick - pb.ym);
              if (cxClick >= Math.min(pb.x1, pb.x2) - 16 && cxClick <= Math.max(pb.x1, pb.x2) + 16 && d < dMin) {
                dMin = d; hit = pb.idx;
              }
            });
            if (hit >= 0) {
              pinnedBp = pinnedBp === hit ? -1 : hit;
              pinnedRack = -1;
            } else {
              pinnedBp = -1;
              pinnedRack = -1;
            }
          }
          drawHero(performance.now());
        }
        dragging = false;
      });
    });
    heroCanvas.addEventListener("pointerleave", function () {
      hoverX = hoverY = -99;
      if (prefersReduced || heroPaused) drawHero(performance.now());
    });

    $$("[data-hero-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        heroMode = btn.dataset.heroMode;
        pinnedRack = -1;
        pinnedBp = -1;
        $$("[data-hero-mode]").forEach(function (b) { b.classList.toggle("is-active", b === btn); });
        drawHero(performance.now());
      });
    });

    $$("[data-seq-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        seqMode = btn.dataset.seqMode;
        snvIndex = -1;
        snvPulse = -1;
        pinnedBp = -1;
        $$("[data-seq-mode]").forEach(function (b) { b.classList.toggle("is-active", b === btn); });
        drawHero(performance.now());
        showToast("Loaded " + PAYLOADS[seqMode].title + " cluster pipeline");
      });
    });

    $$("[data-rot-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        rotMode = btn.dataset.rotMode;
        dragPitch = 0;
        if (heroPaused && !prefersReduced) {
          heroPaused = false;
          var pb = $("#hero-pause");
          if (pb) { pb.textContent = "Pause"; pb.setAttribute("aria-pressed", "false"); }
        }
        $$("[data-rot-mode]").forEach(function (b) { b.classList.toggle("is-active", b === btn); });
        drawHero(performance.now());
      });
    });

    var snvBtn = $("#hero-snv-btn");
    if (snvBtn) {
      snvBtn.addEventListener("click", function () {
        var payload = PAYLOADS[seqMode] || PAYLOADS.dna;
        snvIndex = pinnedBp >= 0 ? pinnedBp : Math.floor((snvIndex >= 0 ? (snvIndex + 7) : 13) % payload.seq.length);
        snvPulse = 0;
        if (heroMode === "cluster") {
          heroMode = "bridge";
          $$("[data-hero-mode]").forEach(function (b) { b.classList.toggle("is-active", b.dataset.heroMode === "bridge"); });
        }
        if (heroPaused && !prefersReduced) {
          heroPaused = false;
          var pb = $("#hero-pause");
          if (pb) { pb.textContent = "Pause"; pb.setAttribute("aria-pressed", "false"); }
        }
        snvBtn.classList.add("is-active");
        drawHero(performance.now());
        showToast("Injected SNV at bp " + (snvIndex + 1) + " -> GATK / VEP");
      });
    }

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
        drawHero(performance.now());
      });
    }

    var resetBtn = $("#hero-reset");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        rotMode = "spin";
        yawOffset = 0;
        dragPitch = 0;
        pinnedBp = -1;
        pinnedRack = -1;
        snvIndex = -1;
        snvPulse = -1;
        if (snvBtn) snvBtn.classList.remove("is-active");
        $$("[data-rot-mode]").forEach(function (b) { b.classList.toggle("is-active", b.dataset.rotMode === "spin"); });
        if (!prefersReduced) {
          heroPaused = false;
          if (pauseBtn) { pauseBtn.textContent = "Pause"; pauseBtn.setAttribute("aria-pressed", "false"); }
        }
        drawHero(performance.now());
        showToast("Helix rotation & cluster telemetry reset");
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
      sx.fillStyle = themeCols.borderStrong;
      sx.globalAlpha = themeCols.dark ? 0.45 : 0.55;
      for (var gx = 24; gx < SW; gx += 32) {
        for (var gy = 24; gy < SH; gy += 32) {
          sx.fillRect(gx, gy, 1.4, 1.4);
        }
      }

      var w0 = Math.max(0, 1 - Math.abs(p * 3 - 0) * 1.15);
      var w1 = Math.max(0, 1 - Math.abs(p * 3 - 1) * 1.15);
      var w2 = Math.max(0, 1 - Math.abs(p * 3 - 2) * 1.15);
      var w3 = Math.max(0, 1 - Math.abs(p * 3 - 3) * 1.15);
      var time = prefersReduced ? 0 : t;

      // ACT 0: Sequence Tracks & Variant Calling (Monochrome reads + Red SNV locus)
      if (w0 > 0.02) {
        sx.save();
        sx.globalAlpha = w0;
        var refY = SH * 0.24;
        sx.strokeStyle = themeCols.text;
        sx.lineWidth = 2.2;
        sx.beginPath(); sx.moveTo(42, refY); sx.lineTo(SW - 42, refY); sx.stroke();
        sx.fillStyle = themeCols.text;
        sx.font = '11px "JetBrains Mono", monospace';
        sx.fillText("GRCh38 // ALIGNED READS + GATK / PARABRICKS", 42, refY - 14);

        for (var row = 0; row < 7; row++) {
          var ry = refY + 26 + row * 28;
          for (var seg = 0; seg < 4; seg++) {
            var segX = 46 + ((seg * 135 + row * 48 + (time * 0.025)) % (SW - 165));
            var segW = 62 + hash(row * 7 + seg) * 44;
            sx.fillStyle = (seg + row) % 2 === 0 ? themeCols.textSecondary : themeCols.textMuted;
            sx.globalAlpha = w0 * 0.36;
            sx.fillRect(segX, ry, segW, 12);
            if (Math.abs(segX + segW * 0.5 - SW * 0.56) < 60) {
              sx.globalAlpha = w0;
              sx.fillStyle = themeCols.accent;
              sx.fillRect(SW * 0.56 - 2, ry - 1, 4, 14);
            }
          }
        }
        sx.globalAlpha = w0 * 0.92;
        sx.strokeStyle = themeCols.accent;
        sx.setLineDash([4, 4]);
        sx.strokeRect(SW * 0.56 - 16, refY - 8, 32, 224);
        sx.setLineDash([]);
        sx.fillStyle = themeCols.accent;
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
          sx.strokeStyle = themeCols.borderStrong;
          sx.globalAlpha = w1 * 0.7;
          sx.lineWidth = 1.8;
          sx.beginPath(); sx.moveTo(ax, ay); sx.bezierCurveTo(mx, ay, mx, by, bx, by); sx.stroke();

          var u = prefersReduced ? 0.5 : (time * 0.0007 + idx * 0.17) % 1;
          var inv = 1 - u;
          var px = inv*inv*inv*ax + 3*inv*inv*u*mx + 3*inv*u*u*mx + u*u*u*bx;
          var py = inv*inv*inv*ay + 3*inv*inv*u*ay + 3*inv*u*u*by + u*u*u*by;
          sx.globalAlpha = w1;
          sx.fillStyle = idx % 2 === 0 ? themeCols.accent : themeCols.text;
          sx.beginPath(); sx.arc(px, py, 3.4, 0, Math.PI * 2); sx.fill();
        });

        cols.forEach(function (col, cIdx) {
          col.forEach(function (nd, idx) {
            var nx = nd.x * SW, ny = nd.y * SH;
            var isKey = cIdx === 2 && idx === 0;
            sx.globalAlpha = w1 * 0.65;
            sx.strokeStyle = isKey ? themeCols.accent : themeCols.textMuted;
            sx.setLineDash([5, 4]);
            sx.beginPath(); sx.arc(nx, ny, 30, time * 0.0005 + idx, time * 0.0005 + idx + Math.PI * 1.6); sx.stroke();
            sx.setLineDash([]);
            sx.globalAlpha = w1;
            sx.fillStyle = themeCols.bg;
            sx.strokeStyle = isKey ? themeCols.accent : themeCols.text;
            sx.lineWidth = 2;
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
          sx.strokeStyle = r % 2 ? themeCols.textSecondary : themeCols.borderStrong;
          sx.globalAlpha = w2 * (0.3 + (r / rows) * 0.45);
          sx.lineWidth = 1.4;
          sx.stroke();
        }
        var seeds = [[0.3, 0.45], [0.72, 0.56], [0.52, 0.32]];
        seeds.forEach(function (sd, idx) {
          var sxPos = padX + sd[0] * wSpan + (sd[1] - 0.5) * 32 + Math.cos(time * 0.002 + idx * 2) * 14;
          var syPos = padY + sd[1] * hSpan * 0.85 - 16 + Math.sin(time * 0.0025 + idx) * 10;
          sx.globalAlpha = w2;
          sx.fillStyle = idx === 1 ? themeCols.accent : themeCols.text;
          sx.beginPath(); sx.arc(sxPos, syPos, 5.5, 0, Math.PI * 2); sx.fill();
          sx.strokeStyle = idx === 1 ? themeCols.accent : themeCols.textSecondary;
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
            var isHot = (gxi + gyi * 2) % 5 === 0;

            sx.globalAlpha = w3 * 0.9;
            sx.fillStyle = themeCols.bg;
            sx.strokeStyle = isHot ? themeCols.accent : themeCols.borderStrong;
            sx.lineWidth = 1.5;
            sx.beginPath();
            if (typeof sx.roundRect === "function") {
              sx.roundRect(tx, ty, tw, th, 8);
            } else {
              sx.rect(tx, ty, tw, th);
            }
            sx.fill();
            sx.stroke();

            sx.globalAlpha = w3 * pulse;
            sx.fillStyle = isHot ? themeCols.accent : themeCols.text;
            sx.fillRect(tx + 10, ty + 14, (tw - 20) * pulse, 4);
            sx.fillStyle = themeCols.textSecondary;
            sx.font = '9px "JetBrains Mono", monospace';
            sx.fillText("NODE " + String(gyi * gridX + gxi + 1).padStart(2, "0"), tx + 10, ty + th - 10);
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
