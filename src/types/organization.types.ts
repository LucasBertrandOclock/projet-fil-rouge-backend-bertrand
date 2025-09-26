export interface OrganizationData {
  id_organization: number;
  name: string;
  description: string;
  created_at: Date;
  updated_at?: Date;
  deleted_at?: Date;
}

export interface GroupData {
  id_group: number;
  name: string;
  created_at: Date;
  deleted_at?: Date;
  id_organization: number;
}

export interface GroupsUsersData {
  id_user: number;
  id_group: number;
  created_at: Date;
  deleted_at?: Date;
}

export interface BadgeData {
  id_badge: number;
  name: string;
  description: string;
  icon_url: string;
}

export interface UsersBadgesData {
  id_user: number;
  id_badge: number;
  earned_at: Date;
}

export interface EtreFavorisData {
  id_user: number;
  id_quiz: number;
}

export interface CreateOrganizationRequest {
  name: string;
  description: string;
}

export interface UpdateOrganizationRequest {
  name?: string;
  description?: string;
}

export interface CreateGroupRequest {
  name: string;
  id_organization: number;
}

export interface UpdateGroupRequest {
  name?: string;
}

export interface CreateBadgeRequest {
  name: string;
  description: string;
  icon_url: string;
}

export interface AssignBadgeRequest {
  id_user: number;
  id_badge: number;
}