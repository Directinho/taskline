'use client';

import { useState } from 'react';
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";

const emojis: string[] = [
  '🦓', '🐱', '🐶', '🐼', '🦄', '🐙', '🦁', '🐘', 
  '🦊', '🐰', '🌟', '🍎', '🍕', '🚀', '🎉', '🌈'
];

interface Tarefa {
  id: number;
  texto: string;
  completed: boolean;
}

export default function TaskLine() {
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [mensagemCount, setMensagemCount] = useState(0);

  const createMensagem = (texto: string, corFundo: string) => {
    if (mensagemCount >= 3) return;

    const container = document.getElementById('mensagemContainer');
    if (!container) return;

    const mensagem = document.createElement('div');
    mensagem.className = 'mensagem';
    mensagem.textContent = texto;
    mensagem.style.backgroundColor = corFundo;
    mensagem.style.color = 'white';
    mensagem.style.padding = '12px 18px';
    mensagem.style.margin = '8px 0';
    mensagem.style.borderRadius = '8px';
    mensagem.style.fontWeight = '500';
    mensagem.style.display = 'inline-block';

    container.appendChild(mensagem);
    setMensagemCount(prev => prev + 1);

    setTimeout(() => {
      mensagem.remove();
      setMensagemCount(prev => Math.max(0, prev - 1));
    }, 2000);
  };

  const addTarefa = () => {
    const texto = inputValue.trim();

    if (texto === '') {
      alert('Por favor, digite uma tarefa! 😱');
      return;
    }

    const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];

    const novaTarefa: Tarefa = {
      id: Date.now(),
      texto: `${randomEmoji} ${texto}`,
      completed: false,
    };

    setTarefas(prev => [...prev, novaTarefa]);
    setInputValue('');

    createMensagem('Tarefa adicionada com sucesso! 🎉', '#4CAF50');
  };

  const toggleCompletar = (id: number) => {
    setTarefas(prev =>
      prev.map(tarefa =>
        tarefa.id === id ? { ...tarefa, completed: !tarefa.completed } : tarefa
      )
    );
  };

  const removerTarefa = (id: number) => {
    setTarefas(prev => prev.filter(tarefa => tarefa.id !== id));
    createMensagem('Tarefa removida 😢', '#c5000f');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      addTarefa();
    }
  };

  return (
    <>
      <nav className="navbar bg-body-tertiary shadow-sm">
        <div className="container-fluid justify-content-center">
          <a className="navbar-brand fw-bold fs-3" href="#">
            TaskLine
          </a>
        </div>
      </nav>

      <div className="container mt-5" style={{ maxWidth: '700px' }}>
        <div className="card shadow">
          <div className="card-body">
            <h2 className="card-title text-center mb-4">Minhas Tarefas</h2>

            <div className="input-group mb-4">
              <input
                type="text"
                className="form-control form-control-lg"
                placeholder="Digite sua tarefa aqui..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
              />
              <button 
                className="btn btn-primary btn-lg px-4"
                onClick={addTarefa}
              >
                Adicionar
              </button>
            </div>

            <ul className="list-group list-group-flush" id="lista">
              {tarefas.length === 0 ? (
                <li className="list-group-item text-center text-muted py-4">
                  Nenhuma tarefa ainda... Vamos começar? 😊
                </li>
              ) : (
                tarefas.map((tarefa) => (
                  <li
                    key={tarefa.id}
                    className="list-group-item d-flex justify-content-between align-items-center py-3 lista"
                  >
                    <span
                      className={tarefa.completed ? 'completed' : ''}
                      style={{
                        textDecoration: tarefa.completed ? 'line-through' : 'none',
                        fontSize: '1.1rem',
                      }}
                    >
                      {tarefa.texto}
                    </span>

                    <div className="btn-group">
                      <button
                        className="btn btn-outline-success btn-sm me-2"
                        onClick={() => toggleCompletar(tarefa.id)}
                      >
                        Concluir ✅
                      </button>
                      <button
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => removerTarefa(tarefa.id)}
                      >
                        Remover ❌
                      </button>
                    </div>
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>

        <div id="mensagemContainer" className="mt-4 text-center"></div>
      </div>
    </>
  );
}