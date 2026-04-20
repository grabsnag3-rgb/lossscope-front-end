import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { supabase } from "../lib/supabase";
import HeroBlock from "../components/HeroBlock";
import ContentBlock from "../components/ContentBlock";
import ExceptionBlock from "../components/ExceptionBlock";
import BottomLineBlock from "../components/BottomLineBlock";
import RelatedQuestions from "../components/RelatedQuestions";
import brushedField from "../assets/brushed-field.jpg";
import decisionTopography from "../assets/decision-topography.jpg";
import LossScopeBrandSlab from "../components/LossScopeBrandSlab";
import OrnamentalPageBreak from "../components/OrnamentalPageBreak";
import GuidanceDisclaimerBlock from "../components/GuidanceDisclaimerBlock";

const bodyFont =
  'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

const styles = {
  page: {
    minHeight: "100vh",
    background: "#edf1f0",
    color: "#243443",
    fontFamily: bodyFont,
  },
  backdrop: {
    minHeight: "100vh",
    padding: "18px 16px 72px",
    backgroundImage: `
      radial-gradient(circle at 50% 0%, rgba(221,230,234,0.9) 0%, rgba(237,241,240,0.96) 34%, rgba(237,241,240,1) 72%),
      url(${brushedField})
    `,
    backgroundSize: "cover",
    backgroundPosition: "center top",
  },
  inner: {
    width: "100%",
    maxWidth: "470px",
    margin: "0 auto",
  },
  stateCard: {
    borderRadius: "28px",
    background: "rgba(255,255,255,0.68)",
    boxShadow:
      "0 10px 30px rgba(160, 171, 177, 0.16), inset 0 1px 0 rgba(255,255,255,0.78)",
    padding: "24px 20px",
    color: "#304455",
    fontSize: 17,
    lineHeight: 1.5,
    letterSpacing: "-0.015em",
    backdropFilter: "blur(8px)",
  },
  backRow: {
    marginBottom: 10,
    padding: "2px 6px 0",
  },
  backLink: {
    textDecoration: "none",
    color: "rgba(77, 97, 111, 0.82)",
    fontSize: 13,
    fontWeight: 600,
    letterSpacing: "-0.01em",
  },
  microContext: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 10,
    padding: "2px 6px 0",
  },
  contextLeft: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    minWidth: 0,
  },
  contextDot: {
    width: 7,
    height: 7,
    borderRadius: 999,
    background: "#8aac9d",
    flexShrink: 0,
  },
  contextText: {
    fontSize: 12,
    lineHeight: 1.2,
    color: "rgba(77, 97, 111, 0.72)",
    letterSpacing: "-0.01em",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    fontWeight: 500,
  },
  contextRight: {
    fontSize: 10,
    textTransform: "uppercase",
    letterSpacing: "0.14em",
    color: "rgba(108, 126, 140, 0.48)",
    fontWeight: 800,
    flexShrink: 0,
  },
  softBand: {
    position: "relative",
    margin: "8px 0 28px",
    height: 84,
    borderRadius: 30,
    overflow: "hidden",
    background:
      "linear-gradient(135deg, rgba(219,229,235,0.72) 0%, rgba(229,235,237,0.52) 100%)",
  },
  softBandImage: {
    position: "absolute",
    inset: 0,
    backgroundImage: `url(${decisionTopography})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    opacity: 0.12,
    mixBlendMode: "multiply",
  },
  softBandOverlay: {
    position: "absolute",
    inset: 0,
    background:
      "linear-gradient(90deg, rgba(238,242,242,0.82) 0%, rgba(223,232,236,0.36) 50%, rgba(238,242,242,0.82) 100%)",
  },
  softBandText: {
    position: "relative",
    height: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 20px",
    fontSize: 10,
    textTransform: "uppercase",
    letterSpacing: "0.14em",
    color: "rgba(96, 116, 131, 0.56)",
    fontWeight: 800,
  },
};

function getTopicLabel(page, payload) {
  return payload?.hero?.eyebrow || page?.title || "Insurance guidance";
}

function normalizePagePayload(raw) {
  const payload = raw ?? {};

  return {
    hero: payload.hero ?? {},
    title: payload.title ?? "",
    bottom_line: payload.bottom_line ?? "",
    next_step: payload.next_step ?? {},
    exception: payload.exception ?? {},
    key_factors: Array.isArray(payload.key_factors) ? payload.key_factors : [],
    related_questions: Array.isArray(payload.related_questions)
      ? payload.related_questions
      : [],
    what_changes_the_answer: Array.isArray(payload.what_changes_the_answer)
      ? payload.what_changes_the_answer
      : [],
  };
}

function toContentBlock(sectionTitle, value) {
  if (!value) return null;

  if (Array.isArray(value)) {
    const items = value
      .map((item) => {
        if (typeof item === "string") return item;
        if (!item) return "";
        return item.body || item.label || "";
      })
      .filter(Boolean);

    if (!items.length) return null;

    return {
      title: sectionTitle,
      items,
    };
  }

  if (typeof value === "object") {
    const title =
      value.title && value.title !== sectionTitle ? value.title : sectionTitle;
    const text = value.body || value.text || "";

    if (!title && !text) return null;

    return {
      title,
      text,
    };
  }

  if (typeof value === "string") {
    return {
      title: sectionTitle,
      text: value,
    };
  }

  return null;
}

function sortRelationships(a, b) {
  const typeOrder = {
    next_step: 1,
    risk_tradeoff: 2,
    process_help: 3,
    deeper_detail: 4,
  };

  const rankA = a.rank ?? 999;
  const rankB = b.rank ?? 999;
  if (rankA !== rankB) return rankA - rankB;

  const typeA = typeOrder[a.relationship_type] ?? 999;
  const typeB = typeOrder[b.relationship_type] ?? 999;
  return typeA - typeB;
}

export default function PageDetail() {
  const { slug } = useParams();
  const [page, setPage] = useState(null);
  const [relatedPages, setRelatedPages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function loadPage() {
      try {
        setLoading(true);

        const { data: pageData, error: pageError } = await supabase
          .from("pages")
          .select(
            "id,seed_id,source_draft_id,title,slug,page_status,page_payload,published_at,created_at,updated_at"
          )
          .eq("slug", slug)
          .eq("page_status", "published")
          .single();

        if (cancelled) return;

        if (pageError || !pageData) {
          console.error("Failed to load page:", pageError);
          setPage(null);
          setRelatedPages([]);
          setLoading(false);
          return;
        }

        setPage(pageData);

        const { data: relationships, error: relationshipsError } = await supabase
          .from("page_relationships")
          .select("source_page_id,target_page_id,relationship_type,rank")
          .eq("source_page_id", pageData.id);

        if (cancelled) return;

        if (relationshipsError || !relationships?.length) {
          if (relationshipsError) {
            console.error("Failed to load relationships:", relationshipsError);
          }
          setRelatedPages([]);
          setLoading(false);
          return;
        }

        const targetIds = [
          ...new Set(
            relationships.map((row) => row.target_page_id).filter(Boolean)
          ),
        ];

        const { data: targets, error: targetsError } = await supabase
          .from("pages")
          .select("id,title,slug,page_status")
          .in("id", targetIds)
          .eq("page_status", "published");

        if (cancelled) return;

        if (targetsError) {
          console.error("Failed to load related target pages:", targetsError);
          setRelatedPages([]);
          setLoading(false);
          return;
        }

        const targetMap = new Map(
          (targets || []).map((target) => [String(target.id), target])
        );

        const merged = (relationships || [])
          .map((rel) => {
            const target = targetMap.get(String(rel.target_page_id));
            if (!target) return null;

            return {
              relationship_type: rel.relationship_type,
              rank: rel.rank,
              target_page_id: target.id,
              target_title: target.title,
              target_slug: target.slug,
            };
          })
          .filter(Boolean)
          .sort(sortRelationships)
          .slice(0, 4);

        setRelatedPages(merged);
      } catch (err) {
        console.error(err);
        if (!cancelled) {
          setPage(null);
          setRelatedPages([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadPage();

    return () => {
      cancelled = true;
    };
  }, [slug]);

  const payload = useMemo(() => normalizePagePayload(page?.page_payload), [page]);

  const nextStepBlock = useMemo(
    () => toContentBlock("Next step", payload.next_step),
    [payload.next_step]
  );

  const keyFactorsBlock = useMemo(
    () => toContentBlock("Key factors", payload.key_factors),
    [payload.key_factors]
  );

  const whatChangesBlock = useMemo(
    () =>
      toContentBlock(
        "What changes the answer",
        payload.what_changes_the_answer
      ),
    [payload.what_changes_the_answer]
  );

  if (loading) {
    return (
      <main style={styles.page}>
        <div style={styles.backdrop}>
          <div style={styles.inner}>
            <div style={styles.stateCard}>Loading page…</div>
          </div>
        </div>
      </main>
    );
  }

  if (!page) {
    return (
      <main style={styles.page}>
        <div style={styles.backdrop}>
          <div style={styles.inner}>
            <div style={styles.stateCard}>Page not found.</div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main style={styles.page}>
      <div style={styles.backdrop}>
        <div style={styles.inner}>
          <div style={styles.backRow}>
            <Link to="/" style={styles.backLink}>
              ← Back to all pages
            </Link>
          </div>

          <div style={styles.microContext}>
            <div style={styles.contextLeft}>
              <div style={styles.contextDot} />
              <div style={styles.contextText}>{getTopicLabel(page, payload)}</div>
            </div>

            <div style={styles.contextRight}>Guided answer</div>
          </div>

          <HeroBlock
            hero={{
              ...payload.hero,
              title: payload.hero?.question || page.title,
            }}
            pageTitle={page.title}
          />

          <div style={styles.softBand}>
            <div style={styles.softBandImage} />
            <div style={styles.softBandOverlay} />
            <div style={styles.softBandText}>
              <span>Bottom line first</span>
              <span>Then answer</span>
            </div>
          </div>

          <BottomLineBlock bottomLine={payload.bottom_line} />
<OrnamentalPageBreak />

{nextStepBlock ? (
  <ContentBlock block={nextStepBlock} index={0} />
) : null}

          <ExceptionBlock
            exception={{
              title: payload.exception?.title,
              text: payload.exception?.body || payload.exception?.text,
            }}
          />

          {keyFactorsBlock ? (
            <ContentBlock block={keyFactorsBlock} index={1} />
          ) : null}

{whatChangesBlock ? (
  <ContentBlock block={whatChangesBlock} index={2} />
) : null}

<RelatedQuestions related={relatedPages} />

<GuidanceDisclaimerBlock />
        </div>
      </div>
    </main>
  );
}