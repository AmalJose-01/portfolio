// Faint code snippets and terminal lines that drift slowly behind the hero text,
// so the backdrop reads as "software" without competing with the headline.

type Tok = [string, string?]; // text, colour class
type Snippet = {
  title: string;
  lines: Tok[][];
  pos: string; // placement
  delay: string;
  hideOnPhone?: boolean;
};

const k = "text-lime"; // keyword
const s = "text-[#9fd8c9]"; // string
const c = "text-muted/70"; // comment
const t = "text-ink"; // plain

const snippets: Snippet[] = [
  {
    title: "useSessions.ts",
    pos: "left-[4%] top-[14%] sm:left-[6%] sm:top-[16%]",
    delay: "0s",
    lines: [
      [["export ", k], ["const ", k], ["useSessions", t], [" = () => {", t]],
      [["  const ", k], ["{ data }", t], [" = useQuery({", t]],
      [["    queryKey: ", t], ["['sessions']", s], [",", t]],
      [["    queryFn: ", t], ["api.sessions", t]],
      [["  });", t]],
      [["  return ", k], ["data", t], [";", t]],
      [["};", t]],
    ],
  },
  {
    title: "BookingsController.cs",
    pos: "right-[5%] top-[10%] sm:right-[7%] sm:top-[14%]",
    delay: "-6s",
    hideOnPhone: true,
    lines: [
      [["[HttpPost]", c]],
      [["public async ", k], ["Task<IActionResult>", t]],
      [["  Create(", t], ["BookingDto ", t], ["dto", t], [")", t]],
      [["{", t]],
      [["  var ", k], ["id = ", t], ["await ", k], ["_svc.Add(dto);", t]],
      [["  return ", k], ["Created(", t], ["$\"/b/{id}\"", s], [");", t]],
      [["}", t]],
    ],
  },
  {
    title: "zsh",
    pos: "left-[6%] bottom-[12%] sm:left-[9%] sm:bottom-[10%]",
    delay: "-3s",
    hideOnPhone: true,
    lines: [
      [["$ ", k], ["npm run test", t]],
      [["✓ 65 tests passed", s]],
      [["$ ", k], ["git push origin main", t]],
      [["→ deploying to Azure…", c]],
    ],
  },
  {
    title: "query.sql",
    pos: "right-[4%] bottom-[14%] sm:right-[8%] sm:bottom-[12%]",
    delay: "-9s",
    lines: [
      [["SELECT ", k], ["s.Name, ", t], ["COUNT", k], ["(*)", t]],
      [["FROM ", k], ["Students s", t]],
      [["JOIN ", k], ["Enrolments e ", t], ["ON ", k], ["…", t]],
      [["GROUP BY ", k], ["s.Name;", t]],
    ],
  },
];

export function CodeBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 select-none">
      {snippets.map((sn) => (
        <div
          key={sn.title}
          style={{ animationDelay: sn.delay }}
          className={`code-float absolute ${sn.pos} ${
            sn.hideOnPhone ? "hidden sm:block" : ""
          } w-[min(78vw,320px)] rounded-xl border border-ink/10 bg-surface/40 font-mono text-[10px] leading-relaxed opacity-[0.14] shadow-[0_20px_40px_-20px_rgb(0_0_0/0.6)] backdrop-blur-[1px] sm:text-xs sm:opacity-[0.18]`}
        >
          <div className="flex items-center gap-1.5 border-b border-ink/10 px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-lime/70" />
            <span className="h-2 w-2 rounded-full bg-ink/30" />
            <span className="h-2 w-2 rounded-full bg-ink/30" />
            <span className="ml-2 text-muted">{sn.title}</span>
          </div>
          <pre className="px-3 py-2 whitespace-pre">
            {sn.lines.map((line, i) => (
              <div key={i}>
                <span className="mr-3 inline-block w-3 text-right text-muted/40">{i + 1}</span>
                {line.map(([text, cls], j) => (
                  <span key={j} className={cls}>
                    {text}
                  </span>
                ))}
              </div>
            ))}
          </pre>
        </div>
      ))}
    </div>
  );
}
