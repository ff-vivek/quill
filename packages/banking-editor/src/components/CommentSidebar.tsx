/**
 * Comment Sidebar Component
 * Displays all comment threads with ability to add replies
 */
import React, { useState, useCallback } from 'react';
import type { CommentThread, Comment, CommentUser } from '../modules/CommentModule';

interface CommentSidebarProps {
  threads: CommentThread[];
  activeThreadId: string | null;
  currentUser: CommentUser;
  onThreadClick: (threadId: string) => void;
  onAddComment: (threadId: string, content: string) => void;
  onResolveThread: (threadId: string) => void;
  onDeleteThread: (threadId: string) => void;
}

interface CommentItemProps {
  comment: Comment;
  isFirst: boolean;
}

const CommentItem: React.FC<CommentItemProps> = ({ comment, isFirst }) => {
  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    
    if (diff < 60000) return 'Just now';
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className={isFirst ? '' : 'reply-item'}>
      <div className="flex items-center gap-2 mb-1">
        <div className="w-6 h-6 rounded-full bg-bank-primary text-white flex items-center justify-center text-xs font-medium">
          {comment.author.name.charAt(0).toUpperCase()}
        </div>
        <span className="comment-author">{comment.author.name}</span>
        <span className="text-xs text-gray-400">{formatTime(comment.timestamp)}</span>
      </div>
      <p className={isFirst ? 'comment-content' : 'reply-content'}>{comment.content}</p>
    </div>
  );
};

interface ThreadCardProps {
  thread: CommentThread;
  isActive: boolean;
  currentUser: CommentUser;
  onClick: () => void;
  onAddComment: (content: string) => void;
  onResolve: () => void;
  onDelete: () => void;
}

const ThreadCard: React.FC<ThreadCardProps> = ({
  thread,
  isActive,
  currentUser,
  onClick,
  onAddComment,
  onResolve,
  onDelete,
}) => {
  const [replyText, setReplyText] = useState('');
  const [showReplyInput, setShowReplyInput] = useState(false);

  const handleSubmitReply = useCallback(() => {
    if (replyText.trim()) {
      onAddComment(replyText.trim());
      setReplyText('');
      setShowReplyInput(false);
    }
  }, [replyText, onAddComment]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmitReply();
    }
  }, [handleSubmitReply]);

  return (
    <div
      className={`comment-thread ${isActive ? 'active' : ''}`}
      onClick={onClick}
    >
      {/* Selected Text Preview */}
      <div className="comment-thread-text">
        "{thread.selectedText}"
      </div>

      {/* Comments */}
      {thread.comments.length === 0 ? (
        <div className="text-sm text-gray-400 italic">No comments yet</div>
      ) : (
        <div className="space-y-3">
          {thread.comments.map((comment, index) => (
            <CommentItem
              key={comment.id}
              comment={comment}
              isFirst={index === 0}
            />
          ))}
        </div>
      )}

      {/* Actions */}
      {isActive && (
        <div className="mt-3 pt-3 border-t border-gray-100">
          {showReplyInput || thread.comments.length === 0 ? (
            <div className="space-y-2">
              <textarea
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={thread.comments.length === 0 ? "Add a comment..." : "Reply..."}
                className="comment-input"
                rows={2}
                autoFocus
              />
              <div className="flex gap-2">
                <button
                  onClick={handleSubmitReply}
                  disabled={!replyText.trim()}
                  className="comment-submit disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {thread.comments.length === 0 ? 'Comment' : 'Reply'}
                </button>
                {thread.comments.length > 0 && (
                  <button
                    onClick={() => {
                      setShowReplyInput(false);
                      setReplyText('');
                    }}
                    className="px-4 py-1.5 text-gray-600 text-sm hover:bg-gray-100 rounded-lg"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="flex gap-2">
              <button
                onClick={() => setShowReplyInput(true)}
                className="text-sm text-bank-primary hover:underline"
              >
                Reply
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onResolve();
                }}
                className="text-sm text-green-600 hover:underline"
              >
                Resolve
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (confirm('Delete this comment thread?')) {
                    onDelete();
                  }
                }}
                className="text-sm text-red-600 hover:underline"
              >
                Delete
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export const CommentSidebar: React.FC<CommentSidebarProps> = ({
  threads,
  activeThreadId,
  currentUser,
  onThreadClick,
  onAddComment,
  onResolveThread,
  onDeleteThread,
}) => {
  const [filter, setFilter] = useState<'all' | 'unresolved' | 'resolved'>('unresolved');

  const filteredThreads = threads.filter(thread => {
    if (filter === 'unresolved') return !thread.resolved;
    if (filter === 'resolved') return thread.resolved;
    return true;
  });

  const sortedThreads = [...filteredThreads].sort((a, b) => b.createdAt - a.createdAt);

  return (
    <div className="comment-sidebar">
      {/* Header */}
      <div className="comment-sidebar-header">
        <div className="flex items-center justify-between">
          <span>Comments ({threads.filter(t => !t.resolved).length})</span>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as any)}
            className="text-sm border border-gray-300 rounded px-2 py-1"
          >
            <option value="unresolved">Open</option>
            <option value="resolved">Resolved</option>
            <option value="all">All</option>
          </select>
        </div>
      </div>

      {/* Thread List */}
      <div className="flex-1 overflow-y-auto">
        {sortedThreads.length === 0 ? (
          <div className="p-4 text-center text-gray-400 text-sm">
            {filter === 'unresolved' ? (
              <>
                <svg className="w-12 h-12 mx-auto mb-2 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                <p>No open comments</p>
                <p className="text-xs mt-1">Select text to add a comment</p>
              </>
            ) : (
              <p>No comments to show</p>
            )}
          </div>
        ) : (
          sortedThreads.map(thread => (
            <ThreadCard
              key={thread.id}
              thread={thread}
              isActive={thread.id === activeThreadId}
              currentUser={currentUser}
              onClick={() => onThreadClick(thread.id)}
              onAddComment={(content) => onAddComment(thread.id, content)}
              onResolve={() => onResolveThread(thread.id)}
              onDelete={() => onDeleteThread(thread.id)}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default CommentSidebar;
