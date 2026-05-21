import { supabase } from '../lib/supabase';

const AVATAR_COLORS = ['#4F6EF7', '#10B981', '#8B5CF6', '#F59E0B', '#06B6D4', '#EF4444'];

function getInitials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

function avatarColorFromId(id) {
  let hash = 0;
  for (let i = 0; i < id.length; i += 1) {
    hash = id.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

export function mapApplicationRow(row) {
  const name = row.name;
  return {
    id: row.id,
    name,
    applicant: name,
    initials: getInitials(name),
    avatarColor: avatarColorFromId(row.id),
    purpose: row.purpose,
    amount: Number(row.amount),
    status: row.status,
    score: row.score == null ? '—' : Number(row.score),
    date: row.date,
    email: row.email,
    phone: row.phone,
    income: row.income != null ? Number(row.income) : 0,
    employment: row.employment,
    term: row.term,
  };
}

export async function fetchApplications() {
  const { data, error } = await supabase
    .from('applications')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return (data ?? []).map(mapApplicationRow);
}

export async function insertApplication(application) {
  const { data, error } = await supabase
    .from('applications')
    .insert({
      id: application.id,
      name: application.name,
      purpose: application.purpose,
      amount: application.amount,
      status: application.status,
      score: application.score === '—' ? null : application.score,
      date: application.date,
      email: application.email ?? null,
      phone: application.phone ?? null,
      income: application.income || null,
      employment: application.employment ?? null,
      term: application.term ?? null,
    })
    .select()
    .single();

  if (error) throw error;
  return mapApplicationRow(data);
}

export async function updateApplicationStatus(id, status) {
  const { data, error } = await supabase
    .from('applications')
    .update({ status })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return mapApplicationRow(data);
}
