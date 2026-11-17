"use client";

import React, { useState } from "react";
import { 
  Terminal, FileText, Presentation, Table, Mail, CheckCircle2, 
  Copy, Printer, ExternalLink, Sparkles, BookOpen, ChevronRight, Award, Download
} from "lucide-react";

export default function BCSL013SolvedAssignment() {
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const copyCode = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(id);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-emerald-500 selection:text-white pb-20">
      {/* Top Banner */}
      <header className="border-b border-slate-800 bg-slate-900/90 backdrop-blur-md sticky top-0 z-30 px-4 py-3 sm:px-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-800 flex items-center justify-center font-black text-white text-base shadow-lg shadow-blue-500/20">
            BCA
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-400 bg-blue-950/60 border border-blue-800/80 px-2 py-0.5 rounded-full">
                IGNOU BCA Semester-I Assignment
              </span>
              <span className="text-xs text-slate-400 font-medium">
                Session 2026 - 2027
              </span>
            </div>
            <h1 className="text-sm sm:text-base font-extrabold text-white tracking-tight flex items-center gap-2">
              BCSL-013: Computer Basics and PC Software Lab <span className="text-xs font-normal text-slate-400">(Solved Lab Files)</span>
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white transition-all cursor-pointer shadow-sm"
          >
            <Printer size={14} />
            <span>Print Solved PDF</span>
          </button>
        </div>
      </header>

      {/* Quick Download Strip for Actual Assignment Files */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-6">
        <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-950/60 via-slate-900 to-slate-900 border border-blue-800/60 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-lg">
          <div>
            <div className="text-xs font-black uppercase tracking-wider text-emerald-400 flex items-center gap-1.5 mb-1">
              <Download size={14} />
              <span>Download Ready-to-Submit Working Assignment Files</span>
            </div>
            <p className="text-xs text-slate-300">
              Download the official `.xlsx`, `.pptx`, and `.docx` files pre-formatted with all required formulas, slide notes, and multi-level tables.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0">
            {/* PowerPoint File */}
            <a
              href="/downloads/bcsl-013/BCSL013_Q2_Advantages_Disadvantages_AI.pptx"
              download
              className="px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/50 text-amber-200 text-xs font-bold transition-all flex items-center gap-1.5"
            >
              <Presentation size={14} className="text-amber-400" />
              <span>Q2 Presentation (.pptx)</span>
            </a>

            {/* Word Document */}
            <a
              href="/downloads/bcsl-013/BCSL013_Q3_Use_of_AI_in_Learning.docx"
              download
              className="px-3 py-1.5 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/50 text-purple-200 text-xs font-bold transition-all flex items-center gap-1.5"
            >
              <FileText size={14} className="text-purple-400" />
              <span>Q3 Word Document (.docx)</span>
            </a>

            {/* Excel Sheet */}
            <a
              href="/downloads/bcsl-013/BCSL013_Q4_Student_Mark_List.xlsx"
              download
              className="px-3 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/50 text-emerald-200 text-xs font-bold transition-all flex items-center gap-1.5"
            >
              <Table size={14} className="text-emerald-400" />
              <span>Q4 Excel Sheet (.xlsx)</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Solved Assignment Container */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 space-y-10">

        {/* =========================================================================
            QUESTION 1: LINUX OPERATING SYSTEM (16 MARKS)
            ========================================================================= */}
        <section className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-6">
          <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Terminal className="text-emerald-400" size={20} />
              <h2 className="text-base sm:text-lg font-black text-white">
                Q1: Linux Operating System Commands & Scripting (16 Marks)
              </h2>
            </div>
            <span className="px-2.5 py-1 rounded bg-slate-800 text-emerald-400 font-mono text-xs font-black">
              16 Marks (10 + 6)
            </span>
          </div>

          {/* Part A: 10 Linux Commands */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-wider">
              Part (a): 10 Linux Commands with Syntax & Sample Output (10 Marks)
            </h3>

            <div className="space-y-4 text-xs">
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="font-bold text-white flex justify-between">
                  <span>i) history command</span>
                  <span className="text-slate-500 font-normal">Purpose: Lists chronological history of executed shell commands</span>
                </div>
                <div className="font-mono bg-slate-900 p-2.5 rounded text-emerald-300">
                  $ history | tail -n 5
                </div>
                <div className="font-mono bg-black/60 p-2.5 rounded text-slate-300 border border-slate-850">
                  {"  501  ls -la\n  502  mkdir assignment\n  503  cd assignment\n  504  cat > notes.txt\n  505  history | tail -n 5"}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="font-bold text-white flex justify-between">
                  <span>ii) info command</span>
                  <span className="text-slate-500 font-normal">Purpose: Reads multi-page GNU hypertext info documentation</span>
                </div>
                <div className="font-mono bg-slate-900 p-2.5 rounded text-emerald-300">
                  $ info coreutils &apos;ls invocation&apos;
                </div>
                <div className="font-mono bg-black/60 p-2.5 rounded text-slate-300 border border-slate-850">
                  File: coreutils.info,  Node: ls invocation,  Next: dir invocation<br/>
                  `ls&apos; lists information about files (of any type, including directories).
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="font-bold text-white flex justify-between">
                  <span>iii) cp command</span>
                  <span className="text-slate-500 font-normal">Purpose: Copies files and directories</span>
                </div>
                <div className="font-mono bg-slate-900 p-2.5 rounded text-emerald-300">
                  $ cp source.txt backup_source.txt<br/>
                  $ ls -l source.txt backup_source.txt
                </div>
                <div className="font-mono bg-black/60 p-2.5 rounded text-slate-300 border border-slate-850">
                  -rw-r--r-- 1 student student 420 Nov 17 21:00 backup_source.txt<br/>
                  -rw-r--r-- 1 student student 420 Nov 17 21:00 source.txt
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="font-bold text-white flex justify-between">
                  <span>iv) who command</span>
                  <span className="text-slate-500 font-normal">Purpose: Displays list of currently logged in users</span>
                </div>
                <div className="font-mono bg-slate-900 p-2.5 rounded text-emerald-300">
                  $ who
                </div>
                <div className="font-mono bg-black/60 p-2.5 rounded text-slate-300 border border-slate-850">
                  student  pts/0        2026-11-17 20:45 (:0)
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="font-bold text-white flex justify-between">
                  <span>v) cmp command</span>
                  <span className="text-slate-500 font-normal">Purpose: Compares two files byte by byte and reports first difference</span>
                </div>
                <div className="font-mono bg-slate-900 p-2.5 rounded text-emerald-300">
                  $ cmp file1.txt file2.txt
                </div>
                <div className="font-mono bg-black/60 p-2.5 rounded text-slate-300 border border-slate-850">
                  file1.txt file2.txt differ: byte 25, line 2
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="font-bold text-white flex justify-between">
                  <span>vi) cat command</span>
                  <span className="text-slate-500 font-normal">Purpose: Concatenates and prints file contents to standard output</span>
                </div>
                <div className="font-mono bg-slate-900 p-2.5 rounded text-emerald-300">
                  $ cat sample.txt
                </div>
                <div className="font-mono bg-black/60 p-2.5 rounded text-slate-300 border border-slate-850">
                  Linux is a secure, multi-user, multi-tasking operating system based on UNIX.
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="font-bold text-white flex justify-between">
                  <span>vii) more command</span>
                  <span className="text-slate-500 font-normal">Purpose: Pager filter for crt viewing through text one screenful at a time</span>
                </div>
                <div className="font-mono bg-slate-900 p-2.5 rounded text-emerald-300">
                  $ more /etc/os-release
                </div>
                <div className="font-mono bg-black/60 p-2.5 rounded text-slate-300 border border-slate-850">
                  PRETTY_NAME=&quot;Ubuntu 24.04 LTS&quot;<br/>
                  NAME=&quot;Ubuntu&quot;<br/>
                  VERSION_ID=&quot;24.04&quot;<br/>
                  --More--(45%)
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="font-bold text-white flex justify-between">
                  <span>viii) wc command</span>
                  <span className="text-slate-500 font-normal">Purpose: Print newline, word, and byte counts for files</span>
                </div>
                <div className="font-mono bg-slate-900 p-2.5 rounded text-emerald-300">
                  $ wc sample.txt
                </div>
                <div className="font-mono bg-black/60 p-2.5 rounded text-slate-300 border border-slate-850">
                  {"  2   24  148 sample.txt  (2 lines, 24 words, 148 bytes)"}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="font-bold text-white flex justify-between">
                  <span>ix) mkdir command</span>
                  <span className="text-slate-500 font-normal">Purpose: Creates directory / folder tree</span>
                </div>
                <div className="font-mono bg-slate-900 p-2.5 rounded text-emerald-300">
                  $ mkdir -p bca_lab/bcsl013/assignments<br/>
                  $ ls -ld bca_lab/bcsl013/assignments
                </div>
                <div className="font-mono bg-black/60 p-2.5 rounded text-slate-300 border border-slate-850">
                  drwxr-xr-x 2 student student 4096 Nov 17 21:05 bca_lab/bcsl013/assignments
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="font-bold text-white flex justify-between">
                  <span>x) grep command</span>
                  <span className="text-slate-500 font-normal">Purpose: Print lines matching a specified pattern/regular expression</span>
                </div>
                <div className="font-mono bg-slate-900 p-2.5 rounded text-emerald-300">
                  $ grep -i &quot;linux&quot; sample.txt
                </div>
                <div className="font-mono bg-black/60 p-2.5 rounded text-slate-300 border border-slate-850">
                  <span className="text-emerald-400 font-bold">Linux</span> is a secure, multi-user, multi-tasking operating system based on UNIX.
                </div>
              </div>
            </div>
          </div>

          {/* Part B: File operations & Permissions */}
          <div className="space-y-4 pt-4 border-t border-slate-800">
            <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-wider">
              Part (b): Linux File Creation, Word Count &amp; Permission Change (6 Marks)
            </h3>

            <div className="space-y-3 text-xs leading-relaxed">
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="font-bold text-white">Step 1: Create file with two paragraphs on Linux Advantages</div>
                <div className="font-mono bg-slate-900 p-2.5 rounded text-emerald-300">
                  cat &lt;&lt; &apos;EOF&apos; &gt; linux_advantages.txt<br/>
                  The Linux operating system is an open-source, highly secure, and stable environment that powers modern supercomputers and web servers. The user has complete control over system kernels and software packages without compulsory license fees.<br/>
                  <br/>
                  The versatility of the Linux architecture allows seamless multitasking and memory management. The robust file permission structure protects the system against malware, making it the preferred choice for computer scientists worldwide.<br/>
                  EOF
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="font-bold text-white">Step 2: Copy file to &quot;assignment.txt&quot;</div>
                <div className="font-mono bg-slate-900 p-2.5 rounded text-emerald-300">
                  cp linux_advantages.txt assignment.txt
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="font-bold text-white">Step 3: Count occurrences of word &quot;the&quot; (case-insensitive)</div>
                <div className="font-mono bg-slate-900 p-2.5 rounded text-emerald-300">
                  grep -o -i &quot;\bthe\b&quot; assignment.txt | wc -l
                </div>
                <div className="font-mono bg-black/60 p-2.5 rounded text-emerald-400 font-bold">
                  Output: 7
                </div>
                <p className="text-slate-400 text-[11px]">
                  Explanation: <code>-o</code> outputs each matched word on a new line, <code>-i</code> ignores case (matches &quot;The&quot; and &quot;the&quot;), <code>\b</code> specifies word boundaries, and <code>wc -l</code> counts total lines.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="font-bold text-white">Step 4: Display initial file permissions</div>
                <div className="font-mono bg-slate-900 p-2.5 rounded text-emerald-300">
                  ls -l assignment.txt
                </div>
                <div className="font-mono bg-black/60 p-2.5 rounded text-slate-300 border border-slate-850">
                  -rw-r--r-- 1 student student 438 Nov 17 21:10 assignment.txt
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="font-bold text-white">Step 5: Change permissions to r--r--r-- (Read-only for all)</div>
                <div className="font-mono bg-slate-900 p-2.5 rounded text-emerald-300">
                  chmod 444 assignment.txt<br/>
                  ls -l assignment.txt
                </div>
                <div className="font-mono bg-black/60 p-2.5 rounded text-emerald-400 font-bold border border-slate-850">
                  -r--r--r-- 1 student student 438 Nov 17 21:10 assignment.txt
                </div>
                <p className="text-slate-400 text-[11px]">
                  Explanation: Octal 4 represents Read (r), so 444 sets User=r, Group=r, Others=r.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            QUESTION 2: POWERPOINT PRESENTATION (16 MARKS)
            ========================================================================= */}
        <section className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-6">
          <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Presentation className="text-amber-400" size={20} />
              <h2 className="text-base sm:text-lg font-black text-white">
                Q2: Presentation on &quot;Advantages and Disadvantages of Using AI&quot; (16 Marks)
              </h2>
            </div>
            <a
              href="/downloads/bcsl-013/BCSL013_Q2_Advantages_Disadvantages_AI.pptx"
              download
              className="px-2.5 py-1 rounded bg-amber-500/20 border border-amber-500/50 text-amber-300 font-bold text-xs flex items-center gap-1"
            >
              <Download size={13} />
              <span>Download .pptx</span>
            </a>
          </div>

          <div className="space-y-4 text-xs">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="font-bold text-white text-sm">Sequence of Steps Performed:</div>
              <ol className="list-decimal list-inside space-y-1.5 text-slate-300 leading-relaxed">
                <li><strong>Launch Presentation Software:</strong> Open MS PowerPoint or LibreOffice Impress. Choose a unified master design theme via <code>Design &gt; Themes</code>.</li>
                <li><strong>Slide Structure:</strong> Create 8 slides using <code>Home &gt; New Slide</code> (Title Slide, Introduction, 2 Advantages slides, 2 Disadvantages slides, Balancing Human-AI, Conclusion).</li>
                <li><strong>Insert Audio File:</strong> Navigate to Slide 3. Go to <code>Insert &gt; Media &gt; Audio &gt; Audio on My PC</code>. In the Audio Tools tab, set <em>&quot;Play in Background&quot;</em>.</li>
                <li><strong>Insert Video File (Full Screen):</strong> Navigate to Slide 6. Go to <code>Insert &gt; Video &gt; Video on My PC</code>. Under <code>Playback Options</code>, check <em>&quot;Play Full Screen&quot;</em>.</li>
                <li><strong>Timer-Based Automatic Transitions:</strong> Select all slides (`Ctrl+A`), click <code>Transitions</code> tab. Check <em>&quot;After: 00:08.00&quot;</em> (8 seconds per slide) and uncheck <em>&quot;On Mouse Click&quot;</em>. Click <code>Apply To All</code>.</li>
                <li><strong>Speaker Notes:</strong> In the bottom pane of each slide, enter comprehensive speaker notes for presentation delivery.</li>
                <li><strong>Handout Printout (4 slides per page):</strong> Go to <code>File &gt; Print</code>. Under Settings, select <em>&quot;Handouts (4 Slides Horizontal)&quot;</em>.</li>
              </ol>
            </div>

            {/* Complete 8 Slides Blueprint Table */}
            <div className="border border-slate-800 rounded-xl overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-800 text-slate-200">
                    <th className="p-3 border-b border-slate-700 w-16">Slide #</th>
                    <th className="p-3 border-b border-slate-700 w-44">Slide Heading</th>
                    <th className="p-3 border-b border-slate-700">Slide Content Bullet Points</th>
                    <th className="p-3 border-b border-slate-700 w-52">Speaker Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-300">
                  <tr>
                    <td className="p-3 font-mono font-bold text-center">1</td>
                    <td className="p-3 font-bold text-white">Advantages &amp; Disadvantages of AI</td>
                    <td className="p-3">Subtitle: Emerging Tech in Computer Science • BCSL-013 Assignment Demo</td>
                    <td className="p-3 italic">Welcome everyone. Today we examine the transformative power and risks of Artificial Intelligence.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-mono font-bold text-center">2</td>
                    <td className="p-3 font-bold text-white">What is Artificial Intelligence?</td>
                    <td className="p-3">• Simulation of human intelligence in machines • Core pillars: ML, Deep Learning, NLP, Robotics • Rapid evolution across healthcare &amp; education</td>
                    <td className="p-3 italic">AI is not just automation; it is adaptive cognitive decision-making based on large data models.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-mono font-bold text-center">3</td>
                    <td className="p-3 font-bold text-white">Key Advantages: Efficiency &amp; 24/7 Availability</td>
                    <td className="p-3">• Zero fatigue: continuous 24/7 operations • Automation of repetitive mundane tasks • High-speed numerical calculations (🎵 <em>Audio narration attached</em>)</td>
                    <td className="p-3 italic">Unlike human operators, automated AI systems maintain 99.9% uptime with zero cognitive exhaustion.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-mono font-bold text-center">4</td>
                    <td className="p-3 font-bold text-white">Key Advantages: Precision &amp; Healthcare</td>
                    <td className="p-3">• Minimization of human calculation errors • Early medical diagnostics (MRI/CT scans) • Discovery of new molecular drug combinations</td>
                    <td className="p-3 italic">AI diagnostics algorithms identify cancerous anomalies months before visible symptoms appear.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-mono font-bold text-center">5</td>
                    <td className="p-3 font-bold text-white">Disadvantages: High Cost &amp; Job Displacement</td>
                    <td className="p-3">• Expensive compute clusters &amp; GPU infrastructure • Unemployment concerns in routine data entry &amp; manufacturing • Skill gap between manual workers and tech developers</td>
                    <td className="p-3 italic">Economic displacement requires workforce reskilling and government safety nets.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-mono font-bold text-center">6</td>
                    <td className="p-3 font-bold text-white">Disadvantages: Ethics &amp; Hallucinations</td>
                    <td className="p-3">• Algorithmic bias inherited from training datasets • Lack of genuine empathy &amp; ethical judgment • Deepfakes &amp; cybersecurity risks (🎬 <em>Video runs Full Screen</em>)</td>
                    <td className="p-3 italic">A machine does not understand morality; it simply optimizes statistical probability matrices.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-mono font-bold text-center">7</td>
                    <td className="p-3 font-bold text-white">Balanced Human-AI Synergy</td>
                    <td className="p-3">• AI as a co-pilot, not replacement • Regulatory frameworks (AI Safety &amp; Copyright laws) • Augmented intelligence focusing on human creativity</td>
                    <td className="p-3 italic">The optimal future combines algorithmic speed with human empathy and ethical judgment.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-mono font-bold text-center">8</td>
                    <td className="p-3 font-bold text-white">Conclusion &amp; References</td>
                    <td className="p-3">• Responsible development ensures shared prosperity • Thank You! Q&amp;A Session Open • References: Standard Computer Science Curriculum</td>
                    <td className="p-3 italic">Thank you for your attention. I am now open to questions from the evaluator and audience.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* =========================================================================
            QUESTION 3: WORD PROCESSOR & FLYER DESIGN (16 MARKS)
            ========================================================================= */}
        <section className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-6">
          <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="text-purple-400" size={20} />
              <h2 className="text-base sm:text-lg font-black text-white">
                Q3: Word Processing &amp; Flyer Design (16 Marks)
              </h2>
            </div>
            <a
              href="/downloads/bcsl-013/BCSL013_Q3_Use_of_AI_in_Learning.docx"
              download
              className="px-2.5 py-1 rounded bg-purple-500/20 border border-purple-500/50 text-purple-300 font-bold text-xs flex items-center gap-1"
            >
              <Download size={13} />
              <span>Download .docx</span>
            </a>
          </div>

          {/* Part A: 2-Page Document Content */}
          <div className="space-y-4 text-xs">
            <h3 className="text-sm font-bold text-purple-400 uppercase tracking-wider">
              Part (a): 2-Page Word Document on &quot;Use of AI in Learning&quot; (6 Marks)
            </h3>

            <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
              <div>
                <div className="font-bold text-white mb-2">i) Multi-level List of AI Features in Education:</div>
                <div className="font-mono bg-slate-900 p-3 rounded text-slate-200 leading-relaxed">
                  1. Adaptive &amp; Personalized Learning<br/>
                  &nbsp;&nbsp;&nbsp;&nbsp;1.1 Dynamic Pace Adjustment<br/>
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;1.1.1 Remedial problem sets for struggling students<br/>
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;1.1.2 Advanced extension tasks for quick learners<br/>
                  &nbsp;&nbsp;&nbsp;&nbsp;1.2 Multimodal Content Generation<br/>
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;1.2.1 Audio text-to-speech for accessibility<br/>
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;1.2.2 Instant diagram generation for visual learners<br/>
                  2. Automated Evaluation &amp; Feedback<br/>
                  &nbsp;&nbsp;&nbsp;&nbsp;2.1 Code Syntax &amp; Logic Checkers (Python / C / Java)<br/>
                  &nbsp;&nbsp;&nbsp;&nbsp;2.2 Grammar &amp; Essay Stylistic Scoring
                </div>
              </div>

              <div>
                <div className="font-bold text-white mb-2">ii) Table of Educational AI Tools and Their Uses:</div>
                <div className="border border-slate-800 rounded-lg overflow-hidden">
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-slate-800 text-white font-bold">
                      <tr>
                        <th className="p-2.5 border-b border-slate-700">AI Tool</th>
                        <th className="p-2.5 border-b border-slate-700">Primary Learning Use Case</th>
                        <th className="p-2.5 border-b border-slate-700">Beneficiary</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800 text-slate-300">
                      <tr>
                        <td className="p-2.5 font-bold text-emerald-400">Google Gemini / ChatGPT</td>
                        <td className="p-2.5">24/7 personal tutor, summarizing textbooks, explaining complex math theorems</td>
                        <td className="p-2.5">Self-paced Distance Learners</td>
                      </tr>
                      <tr>
                        <td className="p-2.5 font-bold text-emerald-400">Khanmigo (Khan Academy)</td>
                        <td className="p-2.5">Socratic tutoring guide that prompts students with hints instead of direct answers</td>
                        <td className="p-2.5">K-12 &amp; Undergrad Scholars</td>
                      </tr>
                      <tr>
                        <td className="p-2.5 font-bold text-emerald-400">GitHub Copilot</td>
                        <td className="p-2.5">Assisting computer science students in debugging syntax and understanding algorithms</td>
                        <td className="p-2.5">BCA / MCA Coding Labs</td>
                      </tr>
                      <tr>
                        <td className="p-2.5 font-bold text-emerald-400">Grammarly AI</td>
                        <td className="p-2.5">Tone checking, vocabulary enhancement, academic citation formatting</td>
                        <td className="p-2.5">Thesis &amp; Project Report Authors</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <div className="font-bold text-white mb-1">iii) Paragraph on &quot;Learning without AI Tools&quot;:</div>
                <p className="bg-slate-900/80 p-3 rounded border border-slate-800 leading-relaxed text-slate-300">
                  Learning without AI tools cultivates profound cognitive stamina, critical thinking, and unfiltered problem-solving resilience. When students interact directly with physical library textbooks, handwritten mathematical derivations, and collaborative peer discussions, they engage in deep reading and memory encoding that automated answer-generators often bypass. The friction of struggling through a complex algorithm or hunting through multiple encyclopedias develops patience, analytical synthesis, and original research methodology—virtues that prevent students from becoming passively dependent on algorithmic shortcuts.
                </p>
              </div>
            </div>
          </div>

          {/* Part B: Flyer Design */}
          <div className="space-y-4 pt-4 border-t border-slate-800">
            <h3 className="text-sm font-bold text-purple-400 uppercase tracking-wider">
              Part (b): Flyer Design on &quot;Learning Through Open University System&quot; (10 Marks)
            </h3>

            <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-900 via-purple-950 to-slate-950 border-2 border-purple-500 shadow-2xl text-center space-y-4 text-white">
              <div className="inline-block px-3 py-1 bg-amber-400 text-slate-950 font-black rounded-full text-[10px] uppercase tracking-widest shadow-md">
                🎓 Empowering Millions Worldwide
              </div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white uppercase drop-shadow-md">
                LEARNING THROUGH OPEN UNIVERSITY SYSTEM
              </h2>
              <p className="text-purple-200 text-xs sm:text-sm font-semibold max-w-xl mx-auto">
                Break Boundaries • Learn at Your Own Pace • Earn Recognized UGC-DEB Accredited Degrees
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
                <div className="p-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/20">
                  <div className="text-lg">⏰</div>
                  <div className="font-black text-amber-300">100% Flexible Timing</div>
                  <div className="text-[11px] text-purple-200 mt-1">Study while working full-time with weekend counselor sessions.</div>
                </div>
                <div className="p-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/20">
                  <div className="text-lg">💰</div>
                  <div className="font-black text-amber-300">Highly Affordable</div>
                  <div className="text-[11px] text-purple-200 mt-1">Nominal fee structure with free printed and digital self-instructional study material.</div>
                </div>
                <div className="p-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/20">
                  <div className="text-lg">🌍</div>
                  <div className="font-black text-amber-300">Pan-India Network</div>
                  <div className="text-[11px] text-purple-200 mt-1">Hundreds of examination and regional study centers across rural and urban India.</div>
                </div>
              </div>

              <div className="pt-2 border-t border-purple-800/80 flex flex-wrap justify-between items-center text-xs text-purple-300">
                <span>Admissions Open: July &amp; January Cycles</span>
                <span className="font-bold text-white bg-purple-600 px-3 py-1 rounded-lg">Visit: ignou.ac.in</span>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            QUESTION 4: SPREADSHEET / EXCEL FORMULAE (16 MARKS)
            ========================================================================= */}
        <section className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-6">
          <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Table className="text-emerald-400" size={20} />
              <h2 className="text-base sm:text-lg font-black text-white">
                Q4: Student Mark List Spreadsheet with Nested IF Formulae (16 Marks)
              </h2>
            </div>
            <a
              href="/downloads/bcsl-013/BCSL013_Q4_Student_Mark_List.xlsx"
              download
              className="px-2.5 py-1 rounded bg-emerald-500/20 border border-emerald-500/50 text-emerald-300 font-bold text-xs flex items-center gap-1"
            >
              <Download size={13} />
              <span>Download .xlsx</span>
            </a>
          </div>

          <div className="space-y-4 text-xs">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="font-bold text-white text-sm">Sequence of Spreadsheet Steps Performed:</div>
              <ol className="list-decimal list-inside space-y-1.5 text-slate-300 leading-relaxed">
                <li>Open MS Excel or LibreOffice Calc. In row 1, enter column headers: <code>A1: Student Name</code>, <code>B1: Marks in Hindi (200)</code>, <code>C1: Marks in Maths (200)</code>, <code>D1: Marks in Finance (400)</code>, <code>E1: Total (out of 800)</code>, <code>F1: Percentage of Marks</code>, <code>G1: Division</code>.</li>
                <li>In cell <code>E2</code> (Total for Arvind), enter formula: <code className="text-emerald-300 font-mono font-bold">=SUM(B2:D2)</code>. Drag fill handle down to <code>E7</code>.</li>
                <li>In cell <code>F2</code> (Percentage for Arvind), enter formula: <code className="text-emerald-300 font-mono font-bold">=(E2/800)*100</code>. Drag down to <code>F7</code>. Format column F as percentage or number with 2 decimal places.</li>
                <li>In cell <code>G2</code> (Division for Arvind), enter the nested IF formula:<br/>
                  <code className="text-emerald-300 font-mono block bg-slate-900 p-2 rounded mt-1 overflow-x-auto">
                    =IF(F2&gt;=75, &quot;1st with Distinction&quot;, IF(F2&gt;=60, &quot;1st Division&quot;, IF(F2&gt;=50, &quot;2nd Division&quot;, IF(F2&gt;=35, &quot;3rd Division&quot;, &quot;Fail&quot;))))
                  </code>
                </li>
                <li>Drag the fill handle from <code>G2</code> down to <code>G7</code> to compute divisions for all students automatically.</li>
              </ol>
            </div>

            {/* Solved Data Table */}
            <div className="border border-slate-800 rounded-xl overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-800 text-white font-bold text-center">
                    <th className="p-3 border-b border-slate-700 text-left">Student Name (A)</th>
                    <th className="p-3 border-b border-slate-700">Hindi / 200 (B)</th>
                    <th className="p-3 border-b border-slate-700">Maths / 200 (C)</th>
                    <th className="p-3 border-b border-slate-700">Finance / 400 (D)</th>
                    <th className="p-3 border-b border-slate-700 bg-slate-750">Total / 800 (E)</th>
                    <th className="p-3 border-b border-slate-700 bg-slate-750">Percentage (F)</th>
                    <th className="p-3 border-b border-slate-700 bg-emerald-950/60 text-emerald-300">Division (G)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-300 text-center font-mono">
                  <tr>
                    <td className="p-3 font-sans font-bold text-white text-left">Arvind</td>
                    <td className="p-3">150</td>
                    <td className="p-3">150</td>
                    <td className="p-3">300</td>
                    <td className="p-3 font-bold text-white">600</td>
                    <td className="p-3 font-bold text-emerald-400">75.00%</td>
                    <td className="p-3 font-sans font-bold text-emerald-300 bg-emerald-950/30">1st with Distinction</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-sans font-bold text-white text-left">Ajay</td>
                    <td className="p-3">165</td>
                    <td className="p-3">145</td>
                    <td className="p-3">320</td>
                    <td className="p-3 font-bold text-white">630</td>
                    <td className="p-3 font-bold text-emerald-400">78.75%</td>
                    <td className="p-3 font-sans font-bold text-emerald-300 bg-emerald-950/30">1st with Distinction</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-sans font-bold text-white text-left">Rehman</td>
                    <td className="p-3">160</td>
                    <td className="p-3">136</td>
                    <td className="p-3">250</td>
                    <td className="p-3 font-bold text-white">546</td>
                    <td className="p-3 font-bold text-blue-400">68.25%</td>
                    <td className="p-3 font-sans font-bold text-blue-300 bg-blue-950/30">1st Division</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-sans font-bold text-white text-left">Roger</td>
                    <td className="p-3">145</td>
                    <td className="p-3">149</td>
                    <td className="p-3">190</td>
                    <td className="p-3 font-bold text-white">484</td>
                    <td className="p-3 font-bold text-blue-400">60.50%</td>
                    <td className="p-3 font-sans font-bold text-blue-300 bg-blue-950/30">1st Division</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-sans font-bold text-white text-left">Samay</td>
                    <td className="p-3">135</td>
                    <td className="p-3">154</td>
                    <td className="p-3">250</td>
                    <td className="p-3 font-bold text-white">539</td>
                    <td className="p-3 font-bold text-amber-400">67.38%</td>
                    <td className="p-3 font-sans font-bold text-blue-300 bg-blue-950/30">1st Division</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-sans font-bold text-white text-left">Baljeet</td>
                    <td className="p-3">130</td>
                    <td className="p-3">165</td>
                    <td className="p-3">350</td>
                    <td className="p-3 font-bold text-white">645</td>
                    <td className="p-3 font-bold text-emerald-400">80.63%</td>
                    <td className="p-3 font-sans font-bold text-emerald-300 bg-emerald-950/30">1st with Distinction</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* =========================================================================
            QUESTION 5: MS OUTLOOK / EMAIL CONFIGURATION (16 MARKS)
            ========================================================================= */}
        <section className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-6">
          <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Mail className="text-cyan-400" size={20} />
              <h2 className="text-base sm:text-lg font-black text-white">
                Q5: MS Outlook Scheduling, Invitations &amp; Junk Rules (16 Marks)
              </h2>
            </div>
            <span className="px-2.5 py-1 rounded bg-slate-800 text-cyan-400 font-mono text-xs font-black">
              16 Marks (4 Tasks)
            </span>
          </div>

          <div className="space-y-5 text-xs">
            {/* 5a: Meeting Schedule */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="font-bold text-white text-sm">a) Create Weekly Meeting Schedule for 4 Friends (3 Consecutive Weeks):</div>
              <p className="text-slate-400 leading-relaxed">
                <strong>Steps:</strong> In Outlook Calendar, click <code>New Meeting</code>. Set Title: <em>&quot;Group Study Schedule&quot;</em>. Add Attendees: <code>arvind@bca.in, ajay@bca.in, rehman@bca.in, roger@bca.in</code>. Set Start Time: Saturday 10:00 AM. Click <code>Recurrence</code> button &gt; Select <em>Weekly</em> &gt; Recur every 1 week on Saturday &gt; End after: <em>3 occurrences</em>. Click <code>Send</code>.
              </p>
            </div>

            {/* 5b: Email with Signature (Generic Dummy Information) */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="font-bold text-white text-sm">b) Email Inviting Friends with Custom Academic Signature:</div>
              <div className="p-3 bg-slate-900 rounded border border-slate-800 space-y-2 font-sans">
                <div><strong>To:</strong> arvind@bca.in; ajay@bca.in; rehman@bca.in; roger@bca.in</div>
                <div><strong>Subject:</strong> Invitation to Attend Weekly Group Study Session</div>
                <div className="text-slate-300 pt-1 leading-relaxed">
                  Dear Friends,<br/>
                  Hope this email finds you well. To prepare thoroughly for our upcoming IGNOU BCSL-013 and BCS-011 examinations, we are organizing a weekly group study session starting this Saturday at 10:00 AM. Please bring your practical notebooks and lab exercises.<br/>
                  Looking forward to seeing you all.
                </div>
                {/* Generic Sample Signature */}
                <div className="border-t border-slate-800 pt-2 text-[11px] font-mono text-emerald-400">
                  --<br/>
                  Best Regards,<br/>
                  <strong>Aarav Sharma</strong> | BCA Scholar (Semester 1)<br/>
                  Enrollment No: 2409876543 • Study Centre: 29010 (Regional Centre Delhi-2)<br/>
                  Indira Gandhi National Open University (IGNOU)<br/>
                  Email: aarav.sharma24@ignou.ac.in
                </div>
              </div>
            </div>

            {/* 5c: Discussion Message */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="font-bold text-white text-sm">c) Invitation Message on &quot;Future of Computing&quot;:</div>
              <div className="p-3 bg-slate-900 rounded border border-slate-800 space-y-1 text-slate-300 leading-relaxed">
                <div><strong>Subject:</strong> Brainstorming Circle: The Future of Computing &amp; Quantum AI</div>
                <p>
                  Hey team! Next Tuesday evening, we are hosting an open roundtable on the &quot;Future of Computing&quot;—covering Quantum processing, edge AI, and decentralized systems. Let&apos;s share ideas, debate emerging trends, and explore potential BCA final-year project concepts. Your unique perspectives will make the discussion truly enriching!
                </p>
              </div>
            </div>

            {/* 5d: Junk Mail Auto-Delete Rule */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="font-bold text-white text-sm">d) Configure Outlook Rule to Automatically Delete Emails from Junk Senders:</div>
              <ol className="list-decimal list-inside space-y-1 text-slate-300 leading-relaxed">
                <li>In Outlook, click <code>File &gt; Manage Rules &amp; Alerts</code>.</li>
                <li>Click <code>New Rule</code> &gt; Under <em>&quot;Start from a blank rule&quot;</em>, select <em>&quot;Apply rule on messages I receive&quot;</em> &gt; Click <code>Next</code>.</li>
                <li>In Step 1 condition list, check <em>&quot;from people or public group&quot;</em> (or <em>&quot;with specific words in the sender&apos;s address&quot;</em>). Enter the junk account address: <code>spammer@junkdomain.com</code> &gt; Click <code>Next</code>.</li>
                <li>In Step 2 action list, check <em>&quot;permanently delete it&quot;</em> (or <em>&quot;delete it&quot;</em> to move to Deleted Items).</li>
                <li>Click <code>Finish</code> and ensure <em>&quot;Turn on this rule&quot;</em> is checked &gt; Click <code>Apply</code> and <code>OK</code>.</li>
              </ol>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
