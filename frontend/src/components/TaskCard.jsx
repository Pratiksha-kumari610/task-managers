import React from 'react';
import { Calendar, User, CheckCircle2, Circle, Clock, Edit, Trash2 } from 'lucide-react';

const TaskCard = ({ task, onUpdateStatus, onEdit, onDelete, isAdmin }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'DONE': return 'bg-green-100 text-green-700 border-green-200';
      case 'IN_PROGRESS': return 'bg-blue-100 text-blue-700 border-blue-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'DONE': return <CheckCircle2 className="w-4 h-4" />;
      case 'IN_PROGRESS': return <Clock className="w-4 h-4" />;
      default: return <Circle className="w-4 h-4" />;
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col h-full group">
      <div className="flex justify-between items-start mb-4">
        <span className={`px-2.5 py-1 rounded-full text-xs font-bold border flex items-center gap-1.5 ${getStatusColor(task.status)}`}>
          {getStatusIcon(task.status)}
          {task.status.replace('_', ' ')}
        </span>
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            onClick={() => onEdit(task)}
            className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
            title="Edit Task"
          >
            <Edit className="w-4 h-4" />
          </button>
          {isAdmin && (
            <button 
              onClick={() => onDelete(task.id)}
              className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
              title="Delete Task"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <h3 className="text-lg font-bold text-slate-800 mb-2 line-clamp-1">{task.title}</h3>
      <p className="text-slate-600 text-sm mb-6 flex-grow line-clamp-3">
        {task.description || <span className="italic text-slate-400">No description provided</span>}
      </p>

      <div className="space-y-3 pt-4 border-t border-slate-100">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <User className="w-4 h-4 text-slate-400" />
          <span className="font-medium">Assigned to:</span>
          <span className="text-slate-700">{task.assignedTo?.name || 'Unassigned'}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Calendar className="w-4 h-4 text-slate-400" />
          <span className="font-medium">Created:</span>
          <span className="text-slate-700">{new Date(task.createdAt).toLocaleDateString()}</span>
        </div>
      </div>

      <div className="mt-6 flex gap-2">
        {task.status !== 'TODO' && (
          <button
            onClick={() => onUpdateStatus(task.id, 'TODO')}
            className="flex-1 px-3 py-2 text-xs font-bold bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 transition-colors"
          >
            To Do
          </button>
        )}
        {task.status !== 'IN_PROGRESS' && (
          <button
            onClick={() => onUpdateStatus(task.id, 'IN_PROGRESS')}
            className="flex-1 px-3 py-2 text-xs font-bold bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
          >
            Start
          </button>
        )}
        {task.status !== 'DONE' && (
          <button
            onClick={() => onUpdateStatus(task.id, 'DONE')}
            className="flex-1 px-3 py-2 text-xs font-bold bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors"
          >
            Done
          </button>
        )}
      </div>
    </div>
  );
};

export default TaskCard;
