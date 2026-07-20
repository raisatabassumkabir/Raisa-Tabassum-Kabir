"use client";

import { useState, useEffect } from "react";
import { Terminal, X } from "lucide-react";

const terminalLines = [
  { prefix: "$", command: "whoami", output: "raisatabassum" },
  { prefix: "$", command: "cat profile.json", output: null, isJson: true },
  {
    prefix: "$",
    command: "echo $GITHUB",
    output: "github.com/raisatabassumkabir",
  },
  {
    prefix: "$",
    command: "echo $LINKEDIN",
    output: "linkedin.com/in/raisa-tabassum-kabir",
  },
  { prefix: "$", command: "echo $LOCATION", output: "Dhaka, Bangladesh" },
];

const profileData = {
  name: "Raisa Tabassum Kabir",
  title: "Software Engineer and Java Expert",
  location: "Dhaka, Bangladesh",
  education: "B.Sc. in CSE",
  skills: [
    "Java, JavaScript, Python",
    "Spring Boot, React",
    "MySQL, MongoDB",
    "Data Structures & Algorithms",
  ],
  interests: ["Web Development", "Image Processing", "Research"],
};

function TerminalWindow() {
  const [currentLine, setCurrentLine] = useState(0);
  const [typing, setTyping] = useState(false);
  const [displayedCommand, setDisplayedCommand] = useState("");

  useEffect(() => {
    const line = terminalLines[currentLine];
    if (!line) return;

    setTyping(true);
    let charIndex = 0;

    const typeInterval = setInterval(() => {
      if (charIndex <= line.command.length) {
        setDisplayedCommand(line.command.slice(0, charIndex));
        charIndex++;
      } else {
        clearInterval(typeInterval);
        setTyping(false);

        // Move to next line after a delay
        setTimeout(() => {
          setCurrentLine((prev) => (prev + 1) % terminalLines.length);
        }, 1500);
      }
    }, 50 + Math.random() * 50);

    return () => clearInterval(typeInterval);
  }, [currentLine]);

  return (
    <div className="glass rounded-xl overflow-hidden font-mono text-sm sm:text-base">
      {/* Terminal Header */}
      <div className="flex items-center gap-2 px-4 py-3 bg-muted/30 border-b border-border/50">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
        </div>
        <span className="ml-2 text-muted-foreground text-xs">terminal</span>
      </div>

      {/* Terminal Content */}
      <div className="p-4 sm:p-6 min-h-[280px] sm:min-h-[320px]">
        {terminalLines.slice(0, currentLine + 1).map((line, index) => {
          const isCurrentLine = index === currentLine;
          const showCommand = index < currentLine || (isCurrentLine && !typing);
          const showOutput = index < currentLine;

          return (
            <div key={index} className="mb-3">
              {/* Command */}
              {showCommand && (
                <div className="flex items-center">
                  <span className="text-primary mr-2">{line.prefix}</span>
                  <span className="text-foreground">
                    {isCurrentLine && typing ? displayedCommand : line.command}
                  </span>
                </div>
              )}

              {/* Output */}
              {showOutput && line.output && (
                <div className="ml-4 text-muted-foreground mt-1">
                  {line.output}
                </div>
              )}

              {/* JSON Output */}
              {showOutput && line.isJson && (
                <pre className="ml-4 text-accent text-xs sm:text-sm mt-1 overflow-x-auto">
                  {JSON.stringify(profileData, null, 2)}
                </pre>
              )}
            </div>
          );
        })}

        {/* Blinking Cursor */}
        <div className="flex items-center">
          <span className="text-primary mr-2">$</span>
          <span className="inline-block w-2 h-4 bg-primary animate-pulse" />
        </div>
      </div>
    </div>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="py-20 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">
              <span className="text-gradient">About Me</span>
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                I am a passionate Software Engineer and Java Expert with a dedicated focus on creating responsive,
                user-friendly applications. I hold a Bachelor of Science in Computer Science and Engineering,
                where I honed my skills in Java, Algorithms, and Object-Oriented Programming.
              </p>
              <p>
                My experience ranges from developing comprehensive full-stack library management systems
                to contributing to computer vision research for Bangla Sign Language recognition.
                I enjoy solving complex problems and building systems that make a real difference.
              </p>
              <p>
                Whether it's designing a matchmaking platform or optimizing a personal portfolio,
                I strive for excellence in both code quality and user experience.
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
              <div className="text-center p-4 glass rounded-lg">
                <div className="text-2xl font-bold text-gradient">Java</div>
                <div className="text-xs text-muted-foreground">Expertise</div>
              </div>
              <div className="text-center p-4 glass rounded-lg">
                <div className="text-2xl font-bold text-gradient">Software</div>
                <div className="text-xs text-muted-foreground">Engineering</div>
              </div>
              <div className="text-center p-4 glass rounded-lg">
                <div className="text-2xl font-bold text-gradient">Spring</div>
                <div className="text-xs text-muted-foreground">Boot</div>
              </div>
              <div className="text-center p-4 glass rounded-lg">
                <div className="text-2xl font-bold text-gradient">MySQL</div>
                <div className="text-xs text-muted-foreground">Database</div>
              </div>
            </div>
          </div>

          {/* Terminal */}
          <div>
            <TerminalWindow />
          </div>
        </div>
      </div>
    </section>
  );
}
