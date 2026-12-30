'use client';

import { useState } from 'react';
import { PixIcon } from '@/components/icons/pix-icon';
import { cn } from '@/lib/utils';

interface TreeNode {
  id: string;
  name: string;
  type: 'folder' | 'file';
  description: string;
  children?: TreeNode[];
}

const FULL_STACK_TREE: TreeNode = {
  id: 'root',
  name: 'my-project/',
  type: 'folder',
  description: 'Workspace root containing npm workspaces, shared env template, and root dev scripts.',
  children: [
    {
      id: 'apps',
      name: 'apps/',
      type: 'folder',
      description: 'Separates frontend and backend applications into independent workspace packages.',
      children: [
        {
          id: 'api',
          name: 'api/',
          type: 'folder',
          description: 'Express.js backend workspace with health/hello endpoints and optional PostgreSQL pool.',
          children: [
            {
              id: 'api-db',
              name: 'src/db/',
              type: 'folder',
              description: 'Database directory created when PostgreSQL is selected.',
              children: [
                {
                  id: 'pool',
                  name: 'pool.ts',
                  type: 'file',
                  description: 'Configured pg.Pool instance reading DATABASE_URL from environment variables.',
                },
                {
                  id: 'schema',
                  name: 'schema.sql',
                  type: 'file',
                  description: 'Starter SQL schema file ready to run against your local PostgreSQL instance.',
                },
              ],
            },
            {
              id: 'api-index',
              name: 'src/index.ts',
              type: 'file',
              description: 'Express server entrypoint exposing GET /api/health and GET /api/hello with CORS.',
            },
            {
              id: 'api-pkg',
              name: 'package.json',
              type: 'file',
              description: 'Backend dependencies (express, cors, dotenv, pg) and dev/build scripts.',
            },
          ],
        },
        {
          id: 'web',
          name: 'web/',
          type: 'folder',
          description: 'Next.js App Router (or React + Vite) frontend workspace wired to the Express API.',
          children: [
            {
              id: 'web-page',
              name: 'src/app/page.tsx',
              type: 'file',
              description: 'Starter page that fetches /api/hello from the backend and displays live status.',
            },
            {
              id: 'web-css',
              name: 'src/app/globals.css',
              type: 'file',
              description: 'Tailwind CSS or standard CSS stylesheet depending on your prompt selection.',
            },
            {
              id: 'web-pkg',
              name: 'package.json',
              type: 'file',
              description: 'Frontend dependencies and scripts.',
            },
          ],
        },
      ],
    },
    {
      id: 'env',
      name: '.env.example',
      type: 'file',
      description: 'Template for PORT, CORS_ORIGIN, API URL, and DATABASE_URL.',
    },
    {
      id: 'gitignore',
      name: '.gitignore',
      type: 'file',
      description: 'Standard Node.js ignores for node_modules, .env, .next, and dist.',
    },
    {
      id: 'root-pkg',
      name: 'package.json',
      type: 'file',
      description: 'Root workspace config with `npm run dev` launching frontend and backend together.',
    },
    {
      id: 'readme',
      name: 'README.md',
      type: 'file',
      description: 'Tailored setup instructions for your selected stack.',
    },
  ],
};

export function ProjectStructureExplorer() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    root: true,
    apps: true,
    api: true,
    'api-db': true,
    web: true,
  });
  const [selectedId, setSelectedId] = useState<string>('api-index');

  const toggleFolder = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const findNode = (node: TreeNode, id: string): TreeNode | null => {
    if (node.id === id) return node;
    for (const child of node.children ?? []) {
      const found = findNode(child, id);
      if (found) return found;
    }
    return null;
  };

  const selectedNode = findNode(FULL_STACK_TREE, selectedId) ?? FULL_STACK_TREE;

  const renderNode = (node: TreeNode, depth = 0) => {
    const isFolder = node.type === 'folder';
    const isOpen = !!expanded[node.id];
    const isSelected = selectedId === node.id;

    return (
      <div key={node.id}>
        <button
          type="button"
          onClick={() => {
            setSelectedId(node.id);
            if (isFolder) toggleFolder(node.id);
          }}
          style={{ paddingLeft: `${depth * 16 + 10}px` }}
          className={cn(
            'mono flex w-full cursor-pointer items-center gap-2 rounded-lg py-1.5 pr-3 text-left text-xs transition-colors',
            isSelected
              ? 'bg-accent-soft/60 font-medium text-app-text'
              : 'text-text-secondary hover:bg-surface-subtle hover:text-app-text'
          )}
        >
          <PixIcon
            name={
              isFolder
                ? isOpen
                  ? 'folder-open'
                  : 'folder'
                : node.name.endsWith('.ts') || node.name.endsWith('.tsx')
                  ? 'file-code'
                  : 'file'
            }
            className={cn(
              'h-3.5 w-3.5 shrink-0',
              isFolder ? 'text-accent' : 'text-text-muted'
            )}
          />
          <span className="truncate">{node.name}</span>
        </button>
        {isFolder && isOpen && node.children && (
          <div>{node.children.map((child) => renderNode(child, depth + 1))}</div>
        )}
      </div>
    );
  };

  return (
    <section className="border-b border-app-border/60 px-4 py-10 sm:px-6">
      <div className="mb-5">
        <h2 className="text-lg font-semibold tracking-tight text-app-text sm:text-xl">
          Workspace Layout
        </h2>
        <p className="mt-1 text-sm text-text-secondary">
          Inspect the generated directory tree for full-stack and single-layer projects.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-[1.15fr_0.85fr]">
        <div className="dotted-card p-3">{renderNode(FULL_STACK_TREE)}</div>

        <div className="dotted-card flex flex-col justify-between p-4">
          <div>
            <div className="mb-3 flex items-center gap-2 border-b border-dotted border-app-border pb-2.5">
              <PixIcon
                name={selectedNode.type === 'folder' ? 'folder-open' : 'file-code'}
                className="h-4 w-4 text-accent"
              />
              <span className="mono text-xs font-semibold text-app-text">
                {selectedNode.name}
              </span>
            </div>
            <p className="text-sm leading-6 text-text-secondary">
              {selectedNode.description}
            </p>
          </div>

          <p className="mono mt-6 border-t border-dotted border-app-border pt-3 text-[11px] text-text-muted">
            Single-layer selections scaffold directly at the project root instead of apps/.
          </p>
        </div>
      </div>
    </section>
  );
}
