import { v4 as uuidv4 } from 'uuid';

const STORAGE_KEY = 'mfm_members_db';

// Initialize DB if not exists
const initDb = () => {
  if (!localStorage.getItem(STORAGE_KEY)) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
  }
};

export const getMembers = () => {
  initDb();
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const addMember = (member) => {
  const members = getMembers();
  const newMember = {
    ...member,
    id: uuidv4(),
    createdAt: new Date().toISOString()
  };
  members.push(newMember);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(members));
  return newMember;
};

export const updateMember = (id, updatedData) => {
  const members = getMembers();
  const index = members.findIndex(m => m.id === id);
  if (index !== -1) {
    members[index] = { ...members[index], ...updatedData, updatedAt: new Date().toISOString() };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(members));
    return members[index];
  }
  return null;
};

export const deleteMember = (id) => {
  const members = getMembers();
  const filtered = members.filter(m => m.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
};
