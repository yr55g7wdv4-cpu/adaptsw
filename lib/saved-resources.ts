export const libraryCategories = [
  "Ask PD Coach Results",
  "Worksheets",
  "Posters",
  "Parent Handouts",
  "Teacher Handouts",
  "Clinical Resources",
  "School Resources",
  "Assessments",
  "Crisis Tools",
  "Session Plans",
  "Documentation",
  "Group Curriculum",
  "Saved Packets"
] as const;

export type LibraryCategory = (typeof libraryCategories)[number];

export type SavedResource = {
  id: string;
  user_id: string;
  title: string;
  type: string;
  category: LibraryCategory | string;
  tags: string[];
  notes: string;
  content: string;
  file_url: string | null;
  source_tool: string;
  is_favorite: boolean;
  created_at: string;
  updated_at: string;
};

export type SaveResourceInput = {
  title: string;
  type: string;
  category: LibraryCategory | string;
  tags?: string[];
  notes?: string;
  content?: string;
  fileUrl?: string;
  sourceTool: string;
};
