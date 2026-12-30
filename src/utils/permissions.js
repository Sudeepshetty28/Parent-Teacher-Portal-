export const ROLES = {
  PARENT: 'parent',
  TEACHER: 'teacher',
  ADMIN: 'admin',
}

export const PERMISSIONS = {
  parent: [
    'view_own_child', 'view_grades', 'view_attendance', 'view_fees', 'pay_fees',
    'message_teacher', 'schedule_meeting', 'view_events', 'view_homework',
    'view_behavior', 'view_gallery', 'view_own_reports',
  ],
  teacher: [
    'view_assigned_students', 'edit_grades', 'mark_attendance', 'message_parent',
    'manage_meetings', 'manage_homework', 'manage_behavior', 'post_announcements',
    'view_events', 'view_gallery', 'view_class_reports',
  ],
  admin: [
    'manage_users', 'manage_students', 'view_all_students', 'edit_grades',
    'mark_attendance', 'manage_fees', 'manage_events', 'post_announcements',
    'manage_meetings', 'manage_homework', 'manage_behavior', 'manage_gallery',
    'view_all_reports', 'export_reports', 'oversee_messages',
  ],
}

export const hasPermission = (role, permission) => {
  if (!role || !PERMISSIONS[role]) return false
  return PERMISSIONS[role].includes(permission)
}

export const getDashboardPath = (role) => {
  if (role === ROLES.ADMIN) return '/admin-dashboard'
  if (role === ROLES.TEACHER) return '/teacher-dashboard'
  return '/parent-dashboard'
}
