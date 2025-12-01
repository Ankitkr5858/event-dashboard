import { Trash2, Type, Image, Link } from 'lucide-react';
import { EventModule } from '../types/event';

interface ModuleManagerProps {
  modules: EventModule[];
  onAddModule: (module: EventModule) => void;
  onRemoveModule: (id: string) => void;
  onUpdateModule: (id: string, content: string) => void;
}

const moduleTypes = [
  { type: 'text' as const, label: 'Text Block', icon: Type },
  { type: 'link' as const, label: 'Quick Link', icon: Link },
  { type: 'image' as const, label: 'Image', icon: Image },
];

export function ModuleManager({
  modules,
  onAddModule,
  onRemoveModule,
  onUpdateModule,
}: ModuleManagerProps) {
  const handleAddModule = (type: 'text' | 'image' | 'link' | 'custom') => {
    const newModule: EventModule = {
      id: `module-${Date.now()}`,
      type,
      content: '',
      order: modules.length,
    };
    onAddModule(newModule);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <label className="block text-sm font-medium text-gray-900">
          Customizable Modules
        </label>
      </div>

      <div className="space-y-3 mb-4">
        {modules.map((module) => (
          <div
            key={module.id}
            className="p-4 border border-gray-300 rounded-lg bg-white"
          >
            <div className="flex items-start justify-between mb-2">
              <span className="text-xs font-medium text-gray-500 uppercase">
                {module.type}
              </span>
              <button
                onClick={() => onRemoveModule(module.id)}
                className="text-red-600 hover:text-red-700 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            {module.type === 'text' && (
              <textarea
                value={module.content}
                onChange={(e) => onUpdateModule(module.id, e.target.value)}
                placeholder="Enter text content..."
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              />
            )}

            {module.type === 'link' && (
              <div className="space-y-2">
                <input
                  type="text"
                  value={module.content.split('|')[0] || ''}
                  onChange={(e) => {
                    const url = module.content.split('|')[1] || '';
                    onUpdateModule(module.id, `${e.target.value}|${url}`);
                  }}
                  placeholder="Link text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <input
                  type="url"
                  value={module.content.split('|')[1] || ''}
                  onChange={(e) => {
                    const text = module.content.split('|')[0] || '';
                    onUpdateModule(module.id, `${text}|${e.target.value}`);
                  }}
                  placeholder="https://..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            )}

            {module.type === 'image' && (
              <input
                type="url"
                value={module.content}
                onChange={(e) => onUpdateModule(module.id, e.target.value)}
                placeholder="Enter image URL"
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            )}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2">
        {moduleTypes.map(({ type, label, icon: Icon }) => (
          <button
            key={type}
            onClick={() => handleAddModule(type)}
            className="flex flex-col items-center justify-center p-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all group"
          >
            <Icon className="w-5 h-5 text-gray-400 group-hover:text-blue-600 mb-1" />
            <span className="text-xs text-gray-600 group-hover:text-blue-600 font-medium">
              {label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
