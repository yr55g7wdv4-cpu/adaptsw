// Dormant contracts for future team features. No shared storage or UI is activated.
export type TeamWorkspaceRole = "member" | "supervisor" | "administrator";

export type TeamWorkspace = {
  id: string;
  name: string;
  organizationType: "district" | "agency" | "practice" | "other";
  createdAt: string;
};

export type TeamMembership = {
  workspaceId: string;
  userId: string;
  role: TeamWorkspaceRole;
};

export type SharedLibraryItem = {
  id: string;
  workspaceId: string;
  ownerId: string;
  title: string;
  resourceType: string;
  tags: string[];
  sourceResourceId?: string;
  createdAt: string;
};

export type SupervisorReview = {
  id: string;
  workspaceId: string;
  resourceId: string;
  reviewerId: string;
  status: "requested" | "in_review" | "approved" | "changes_requested";
  feedback?: string;
  updatedAt: string;
};
