export type RelationshipType =
  | "next_step"
  | "risk_tradeoff"
  | "process_help"
  | "deeper_detail";

export type PagePayload = {
  hero?: {
    eyebrow?: string;
    question?: string;
  };
  title?: string;
  bottom_line?: string;
  next_step?: {
    title?: string;
    body?: string;
  };
  exception?: {
    title?: string;
    body?: string;
  };
  key_factors?: Array<{
    label?: string;
    body?: string;
  }>;
  related_questions?: string[];
  what_changes_the_answer?: string[];
};

export type PageRow = {
  id: string;
  seed_id: string;
  source_draft_id: string;
  title: string;
  slug: string;
  page_status: string;
  page_payload: PagePayload;
  published_at: string | null;
  created_at: string;
  updated_at: string;
};

export type RelatedPageLink = {
  relationship_type: RelationshipType;
  rank: number | null;
  target_page_id: string;
  target_title: string;
  target_slug: string;
};