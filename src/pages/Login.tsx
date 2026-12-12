import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  Paper,
  TextField,
  Typography,
  InputAdornment,
} from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import PersonIcon from '@mui/icons-material/Person';
import * as yup from 'yup';
import { api } from '../services/api';
import { useAppStore } from '../store/useAppStore';

const loginSchema = yup.object().shape({
  username: yup.string().required('Informe o usuário.'),
  password: yup.string().required('Informe a senha.'),
});

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const { setSessao, mostrarNotificacao } = useAppStore();

  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [carregando, setCarregando] = useState(false);

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      await loginSchema.validate({ username, password });
      setCarregando(true);

      const response = await api.post('/auth/login', { username, password });
      const { token, username: userAutenticado } = response.data;

      setSessao(token, userAutenticado);
      mostrarNotificacao(`Bem-vindo, ${userAutenticado}!`, 'success');
      void navigate('/alunos');
    } catch (error: any) {
      if (error instanceof yup.ValidationError) {
        mostrarNotificacao(error.message, 'error');
      } else {
        const msgBackend = error.response?.data?.message || 'Usuário ou senha inválidos.';
        mostrarNotificacao(msgBackend, 'error');
      }
    } finally {
      setCarregando(false);
    }
  };

  return (
    <Paper elevation={3} sx={{ p: 4, maxWidth: 420, margin: '80px auto' }}>
      <Typography variant="h5" component="h1" gutterBottom align="center">
        Acesso ao FitTrack
      </Typography>
      <Typography variant="body2" color="text.secondary" align="center" sx={{ mb: 3 }}>
        Entre com suas credenciais para gerenciar matrículas
      </Typography>

      <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
        <TextField
          label="Usuário"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          fullWidth
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <PersonIcon />
                </InputAdornment>
              ),
            },
          }}
        />
        <TextField
          label="Senha"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          fullWidth
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <LockOutlinedIcon />
                </InputAdornment>
              ),
            },
          }}
        />
        <Button
          type="submit"
          variant="contained"
          color="primary"
          size="large"
          disabled={carregando}
        >
          {carregando ? 'Autenticando...' : 'Entrar'}
        </Button>
      </Box>
    </Paper>
  );
};