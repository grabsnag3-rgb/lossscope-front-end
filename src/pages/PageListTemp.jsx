import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";

const shellFontFamily =
  'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

const styles = {
  page: {
    minHeight: "100vh",
    background:
      "radial-gradient(circle at top, rgba(18,26,36,0.9) 0%, rgba(7,11,18,1) 40%, rgba(4,8,14,1) 100%)",
    padding: "24px 14px 40px",
    color: "#eef3f7",
    fontFamily: shellFontFamily,
  },
  inner: {
    width: "100%",
    maxWidth: "760px",
    margin: "0 auto",
  },
  hero: {
    marginBottom: "20px",
    padding: "4px 2px 2px",
  },
  brandRow: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    marginBottom: 14,
  },
  brandDot: {
    width: 7,
    height: 7,
    borderRadius: 999,
    background: "#99b7ab",
    flexShrink: 0,
  },
  brand: {
    fontSize: "12px",
    lineHeight: 1.1,
    letterSpacing: "-0.02em",
    color: "rgba(244,248,252,0.92)",
    fontWeight: 800,
  },
  eyebrow: {
    fontSize: "10px",
    lineHeight: 1,
    textTransform: "uppercase",
    letterSpacing: "0.14em",
    color: "rgba(174, 194, 212, 0.54)",
    fontWeight: 800,
    marginBottom: "12px",
  },
  title: {
    fontSize: "34px",
    lineHeight: 0.94,
    letterSpacing: "-0.06em",
    margin: "0 0 14px 0",
    color: "#f7fbff",
    fontWeight: 780,
    maxWidth: "12ch",
  },
  subline: {
    margin: 0,
    fontSize: "16px",
    lineHeight: 1.55,
    color: "rgba(214, 224, 236, 0.8)",
    maxWidth: "42rem",
  },
  rail: {
    border: "1px solid rgba(70, 98, 130, 0.2)",
    borderRadius: "28px",
    background:
      "linear-gradient(180deg, rgba(10,17,27,0.86) 0%, rgba(9,15,24,0.92) 100%)",
    boxShadow:
      "0 18px 48px rgba(0,0,0,0.28), inset 0 1px 0 rgba(255,255,255,0.03)",
    padding: "14px",
  },
  stateCard: {
    border: "1px solid rgba(86, 116, 148, 0.16)",
    borderRadius: "20px",
    background: "rgba(255,255,255,0.025)",
    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.02)",
    padding: "18px 16px",
    color: "rgba(222, 232, 241, 0.84)",
    fontSize: "15px",
    lineHeight: 1.5,
  },
  list: {
    display: "grid",
    gap: "10px",
  },
  card: {
    border: "1px solid rgba(86, 116, 148, 0.16)",
    borderRadius: "22px",
    background:
      "linear-gradient(180deg, rgba(255,255,255,0.032) 0%, rgba(255,255,255,0.02) 100%)",
    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.02)",
    transition: "transform 140ms ease, border-color 140ms ease",
  },
  link: {
    display: "block",
    textDecoration: "none",
    color: "inherit",
    padding: "18px 16px 16px",
  },
  cardTop: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 10,
  },
  kicker: {
    fontSize: "10px",
    lineHeight: 1,
    textTransform: "uppercase",
    letterSpacing: "0.14em",
    color: "rgba(176, 194, 212, 0.5)",
    fontWeight: 800,
  },
  arrow: {
    fontSize: "15px",
    lineHeight: 1,
    color: "rgba(226, 235, 244, 0.44)",
    fontWeight: 700,
    flexShrink: 0,
  },
  cardTitle: {
    fontSize: "20px",
    lineHeight: 1,
    letterSpacing: "-0.045em",
    margin: "0 0 10px 0",
    color: "#f4f8fc",
    fontWeight: 760,
    maxWidth: "26ch",
  },
  summary: {
    margin: "0 0 14px 0",
    fontSize: "14px",
    lineHeight: 1.58,
    color: "rgba(214, 224, 236, 0.8)",
    maxWidth: "60ch",
  },
  footer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  answerType: {
    fontSize: "12px",
    lineHeight: 1.2,
    color: "rgba(190, 205, 220, 0.62)",
  },
  readLabel: {
    fontSize: "12px",
    lineHeight: 1.2,
    color: "rgba(228, 236, 244, 0.76)",
    fontWeight: 600,
  },
};

function getPayload(page) {
  return page?.page_payload ?? {};
}

function getSummary(page) {
  const payload = getPayload(page);
  return payload?.hero?.question || payload?.bottom_line || "";
}

function getAnswerLabel() {
  return "Guided answer";
}

function getKicker(page) {
  const payload = getPayload(page);
  return payload?.hero?.eyebrow || "Insurance";
}

export default function PageList() {
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorText, setErrorText] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadPages() {
      setLoading(true);
      setErrorText("");

      const { data, error } = await supabase
        .from("pages")
        .select("id,title,slug,page_status,page_payload,published_at")
        .eq("page_status", "published")
        .order("published_at", { ascending: false });

      if (cancelled) return;

      if (error) {
        console.error("Failed to load pages:", error);
        setPages([]);
        setErrorText(error.message || "Failed to load pages.");
      } else {
        setPages(data || []);
      }

      setLoading(false);
    }

    loadPages();

    return () => {
      cancelled = true;
    };
  }, []);

  const pageCountLabel = useMemo(() => {
    if (!pages.length) return "No pages yet";
    if (pages.length === 1) return "1 live page";
    return `${pages.length} live pages`;
  }, [pages]);

  return (
    <main style={styles.page}>
      <div style={styles.inner}>
        <header style={styles.hero}>
          <div style={styles.brandRow}>
            <div style={styles.brandDot} />
            <div style={styles.brand}>LossScope</div>
          </div>

          <div style={styles.eyebrow}>{pageCountLabel}</div>

          <h1 style={styles.title}>Guided answers for high-friction insurance questions.</h1>

          <p style={styles.subline}>
            Clear, decision-first pages designed to get people to the bottom line
            quickly, then help them keep moving.
          </p>
        </header>

        <section style={styles.rail}>
          {loading ? (
            <div style={styles.stateCard}>Loading pages…</div>
          ) : errorText ? (
            <div style={styles.stateCard}>Error: {errorText}</div>
          ) : !pages.length ? (
            <div style={styles.stateCard}>No pages found.</div>
          ) : (
            <div style={styles.list}>
              {pages.map((page) => {
                const summary = getSummary(page);
                const kicker = getKicker(page);
                const answerLabel = getAnswerLabel(page);

                return (
                  <article key={page.id} style={styles.card}>
                    <Link to={`/${page.slug}`} style={styles.link}>
                      <div style={styles.cardTop}>
                        <div style={styles.kicker}>{kicker}</div>
                        <div style={styles.arrow}>↗</div>
                      </div>

                      <h2 style={styles.cardTitle}>{page.title}</h2>

                      {summary ? <p style={styles.summary}>{summary}</p> : null}

                      <div style={styles.footer}>
                        <div style={styles.answerType}>{answerLabel}</div>
                        <div style={styles.readLabel}>Read answer</div>
                      </div>
                    </Link>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}