import React, { createContext, useContext, useState, useEffect } from 'react';
import { workspacesAPI, documentsAPI } from '../services/api';
import { useAuth } from './AuthContext';

const WorkspaceContext = createContext();

export const WorkspaceProvider = ({ children }) => {
  const { token } = useAuth();
  const [workspaces, setWorkspaces] = useState([]);
  const [activeWorkspace, setActiveWorkspace] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchWorkspaces = async () => {
    if (!token) return;
    try {
      setLoading(true);
      const res = await workspacesAPI.getAll();
      setWorkspaces(res.data);
      if (res.data.length > 0 && !activeWorkspace) {
        setActiveWorkspace(res.data[0]);
      }
    } catch (err) {
      console.error("Error loading workspaces:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchDocuments = async () => {
    if (!token) return;
    try {
      const wsId = activeWorkspace ? activeWorkspace.id : null;
      const res = await documentsAPI.getAll(wsId);
      setDocuments(res.data);
    } catch (err) {
      console.error("Error loading documents:", err);
    }
  };

  useEffect(() => {
    fetchWorkspaces();
  }, [token]);

  useEffect(() => {
    fetchDocuments();
  }, [activeWorkspace, token]);

  const selectWorkspace = (ws) => {
    setActiveWorkspace(ws);
  };

  const createWorkspace = async (name, description, color) => {
    const res = await workspacesAPI.create(name, description, color);
    await fetchWorkspaces();
    setActiveWorkspace(res.data);
    return res.data;
  };

  const deleteWorkspace = async (id) => {
    await workspacesAPI.delete(id);
    if (activeWorkspace && activeWorkspace.id === id) {
      setActiveWorkspace(null);
    }
    await fetchWorkspaces();
  };

  return (
    <WorkspaceContext.Provider value={{
      workspaces,
      activeWorkspace,
      documents,
      loading,
      selectWorkspace,
      createWorkspace,
      deleteWorkspace,
      refreshWorkspaces: fetchWorkspaces,
      refreshDocuments: fetchDocuments,
    }}>
      {children}
    </WorkspaceContext.Provider>
  );
};

export const useWorkspace = () => useContext(WorkspaceContext);
