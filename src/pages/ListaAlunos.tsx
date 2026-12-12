import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, Button, IconButton, Typography, Box, CircularProgress, Stack
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import AddIcon from '@mui/icons-material/Add';
import DownloadIcon from '@mui/icons-material/Download';
import LogoutIcon from '@mui/icons-material/Logout';
import { useAlunos } from '../hooks/useAlunos';
import { api } from '../services/api';
import { useAppStore } from '../store/useAppStore';

export const ListaAlunos: React.FC = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { usuario, limparSessao, mostrarNotificacao } = useAppStore();
  const { data: alunos, isLoading, isError } = useAlunos();
  const [exportando, setExportando] = useState(false);

  const deleteMutation = useMutation({
    mutationFn: async (id: number | string) => {
      await api.delete(`/alunos/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['alunos'] });
      mostrarNotificacao('Aluno excluído com sucesso!', 'success');
    },
    onError: () => {
      mostrarNotificacao('Erro ao excluir aluno.', 'error');
    },
  });

  const handleDelete = (id: number | string, nome: string) => {
    if (window.confirm(`Tem certeza que deseja excluir a matrícula de ${nome}?`)) {
      deleteMutation.mutate(id);
    }
  };

  const handleExportarCsv = async () => {
    try {
      setExportando(true);
      const response = await api.get('/alunos/export', {
        responseType: 'blob',
      });

      const url = window.URL.createObjectURL(new Blob([response.data], { type: 'text/csv;charset=utf-8;' }));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'alunos_fittrack.csv');
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);

      mostrarNotificacao('Arquivo CSV exportado com sucesso!', 'success');
    } catch {
      mostrarNotificacao('Não foi possível exportar os dados.', 'error');
    } finally {
      setExportando(false);
    }
  };

  const handleLogout = async () => {
    try {
      await api.post('/auth/logout');
    } catch {
    } finally {
      limparSessao();
      queryClient.clear();
      mostrarNotificacao('Logout realizado com segurança.', 'info');
      navigate('/login');
    }
  };

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (isError) {
    return (
      <Typography color="error" align="center" sx={{ mt: 5 }}>
        Erro ao carregar os dados. Verifique se o backend Spring Boot está em execução.
      </Typography>
    );
  }

  return (
    <Box sx={{ maxWidth: 900, margin: '40px auto', p: 2 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2, mb: 3 }}>
        <Box>
          <Typography variant="h4" component="h1">
            Alunos Matriculados
          </Typography>
          {usuario && (
            <Typography variant="body2" color="text.secondary">
              Operador autenticado: <strong>{usuario}</strong>
            </Typography>
          )}
        </Box>

        <Stack direction="row" spacing={1.5}>
          <Button
            variant="outlined"
            color="primary"
            startIcon={<DownloadIcon />}
            onClick={handleExportarCsv}
            disabled={exportando}
          >
            {exportando ? 'Exportando...' : 'Exportar CSV'}
          </Button>
          <Button
            variant="contained"
            color="primary"
            startIcon={<AddIcon />}
            onClick={() => navigate('/alunos/novo')}
          >
            Novo Aluno
          </Button>
          <Button
            variant="outlined"
            color="error"
            startIcon={<LogoutIcon />}
            onClick={handleLogout}
          >
            Sair
          </Button>
        </Stack>
      </Box>

      <TableContainer component={Paper} elevation={3}>
        <Table>
          <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
            <TableRow>
              <TableCell><strong>ID</strong></TableCell>
              <TableCell><strong>Nome</strong></TableCell>
              <TableCell><strong>E-mail</strong></TableCell>
              <TableCell align="center"><strong>Ações</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {alunos?.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} align="center">Nenhum aluno cadastrado.</TableCell>
              </TableRow>
            ) : (
              alunos?.map((aluno: any) => (
                <TableRow key={aluno.id} hover>
                  <TableCell>{aluno.id}</TableCell>
                  <TableCell>{aluno.nome}</TableCell>
                  <TableCell>{aluno.email}</TableCell>
                  <TableCell align="center">
                    <IconButton
                      color="primary"
                      onClick={() => navigate(`/alunos/editar/${aluno.id}`)}
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton
                      color="error"
                      onClick={() => handleDelete(aluno.id, aluno.nome)}
                      disabled={deleteMutation.isPending}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};