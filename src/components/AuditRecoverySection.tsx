import React from 'react';
import {
  Database,
  GitCommit,
  Trash2,
  Eye,
  RotateCcw,
  CheckCircle2,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  AuditRevisionEntry,
  TrashedRecordItem,
  markAuditRevisionRestored,
  recordAuditMutation,
  deleteAuditRevisionPermanently,
  removeRecordFromTrashVault,
  deleteTrashItemPermanently,
} from '../utils/auditVersionControl';
import { AdminDesignation } from '../types';

export interface AuditRecoverySectionProps {
  auditRevisions: AuditRevisionEntry[];
  trashVaultItems: TrashedRecordItem[];
  auditSubView: 'commits' | 'trash';
  setAuditSubView: React.Dispatch<React.SetStateAction<'commits' | 'trash'>>;
  auditFilterType: string;
  setAuditFilterType: React.Dispatch<React.SetStateAction<string>>;
  selectedAuditDiff: AuditRevisionEntry | null;
  setSelectedAuditDiff: React.Dispatch<React.SetStateAction<AuditRevisionEntry | null>>;
  deskT: any;
  effectiveUser: { id?: string; name?: string };
  currentDesignation: AdminDesignation;
  onRestoreAuditState?: (entityType: string, entityId: string, restoredState: any, actionType: string) => void;
  refreshAuditLogs: () => void;
  showToast: (type: 'success' | 'error' | 'info', message: string, title?: string) => void;
}

export const AuditRecoverySection: React.FC<AuditRecoverySectionProps> = ({
  auditRevisions,
  trashVaultItems,
  auditSubView,
  setAuditSubView,
  auditFilterType,
  setAuditFilterType,
  selectedAuditDiff,
  setSelectedAuditDiff,
  deskT,
  effectiveUser,
  currentDesignation,
  onRestoreAuditState,
  refreshAuditLogs,
  showToast,
}) => {
  return (
    <>
      <div className="bg-white rounded-2xl p-6 border-2 border-[#004AAD] shadow-sm space-y-5 animate-fade-in text-[#004AAD]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#004AAD] pb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-[#004AAD] text-white">
                {deskT.immutableLedgerBadge}
              </span>
            </div>
            <h3 className="text-xl font-black text-[#004AAD] flex items-center gap-2">
              <Database className="w-5 h-5 text-[#004AAD]" />
              <span>{deskT.auditDeskTitle}</span>
            </h3>
            <p className="text-xs text-[#004AAD] mt-0.5">
              {deskT.auditDeskSubtitle}
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => setAuditSubView('commits')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors flex items-center gap-1.5 cursor-pointer ${
                auditSubView === 'commits'
                  ? 'bg-[#004AAD] text-white border-white'
                  : 'bg-white text-[#004AAD] border-[#004AAD]'
              }`}
            >
              <GitCommit className="w-3.5 h-3.5" />
              <span>{deskT.totalAuditEventsLabel} ({auditRevisions.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setAuditSubView('trash')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors flex items-center gap-1.5 cursor-pointer ${
                auditSubView === 'trash'
                  ? 'bg-[#004AAD] text-white border-white'
                  : 'bg-white text-[#004AAD] border-[#004AAD]'
              }`}
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{deskT.restoreStateBtn} ({trashVaultItems.length})</span>
            </button>
          </div>
        </div>

        {auditSubView === 'commits' ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {(['ALL', 'CREATE', 'UPDATE', 'DELETE', 'RESTORE', 'FILE_REPLACE', 'FILE_DELETE', 'STATUS_CHANGE'] as const).map((typeFilter) => (
                  <button
                    key={typeFilter}
                    type="button"
                    onClick={() => setAuditFilterType(typeFilter)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                      auditFilterType === typeFilter
                        ? 'bg-[#004AAD] text-white border-white'
                        : 'bg-white text-[#004AAD] border-[#004AAD] hover:bg-white'
                    }`}
                  >
                    {typeFilter}
                  </button>
                ))}
              </div>
              <span className="text-[11px] font-mono font-bold text-[#004AAD]">
                {auditRevisions.filter(r => auditFilterType === 'ALL' || r.action_type === auditFilterType).length} {deskT.totalAuditEventsLabel}
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b-2 border-[#004AAD] text-[#004AAD] font-bold text-xs uppercase tracking-wider">
                    <th className="pb-3 pr-3">{deskT.colTimestampVersion}</th>
                    <th className="pb-3 px-3">{deskT.colCategoryAction}</th>
                    <th className="pb-3 px-3">{deskT.colActorRole}</th>
                    <th className="pb-3 px-3">{deskT.colTargetRecordSummary}</th>
                    <th className="pb-3 pl-3 text-right">{deskT.colRecoveryControls}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#004AAD]">
                  {auditRevisions
                    .filter(r => auditFilterType === 'ALL' || r.action_type === auditFilterType)
                    .map((rev) => (
                      <tr key={rev.id} className="hover:bg-white transition-colors">
                        <td className="py-3.5 pr-3">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#004AAD] text-white font-mono text-[11px] font-bold">
                            <GitCommit className="w-3 h-3" />
                            {rev.commit_hash}
                          </span>
                          <span className="block text-[10px] text-[#004AAD] font-mono mt-1">
                            {new Date(rev.timestamp).toLocaleString()}
                          </span>
                        </td>
                        <td className="py-3.5 px-3">
                          <span className="inline-block px-2 py-0.5 rounded border border-[#004AAD] bg-white text-[#004AAD] text-[10px] font-black uppercase">
                            {rev.action_type}
                          </span>
                          <strong className="block text-xs font-bold text-[#004AAD] mt-1">
                            {rev.entity_label}
                          </strong>
                          <span className="text-[10px] font-mono text-[#004AAD]">
                            [{rev.entity_type} • {rev.entity_id}]
                          </span>
                        </td>
                        <td className="py-3.5 px-3">
                          <strong className="block text-xs font-bold text-[#004AAD]">{rev.author_name}</strong>
                          <span className="text-[10px] font-mono text-[#004AAD] block">
                            Role: {rev.author_role} &bull; IP: {rev.ip_address}
                          </span>
                        </td>
                        <td className="py-3.5 px-3 max-w-xs">
                          <p className="text-xs text-[#004AAD] font-medium leading-relaxed">{rev.summary}</p>
                          {rev.restored && (
                            <span className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded bg-white text-[#004AAD] border border-[#004AAD] text-[10px] font-bold">
                              <CheckCircle2 className="w-3 h-3" /> {deskT.restoreStateBtn}
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 pl-3 text-right">
                          <div className="inline-flex flex-wrap items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => setSelectedAuditDiff(rev)}
                              className="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-white hover:bg-white text-[#004AAD] border border-[#004AAD] transition-colors cursor-pointer flex items-center gap-1"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>{deskT.inspectDiffBtn}</span>
                            </button>
                            {rev.previous_state && !rev.restored && (
                              <button
                                type="button"
                                onClick={() => {
                                  markAuditRevisionRestored(rev.commit_hash);
                                  if (onRestoreAuditState) {
                                    onRestoreAuditState(rev.entity_type, rev.entity_id, rev.previous_state, rev.action_type);
                                  }
                                  recordAuditMutation({
                                    authorId: effectiveUser.id || 'admin-1',
                                    authorName: effectiveUser.name || 'Super Admin',
                                    authorRole: currentDesignation,
                                    actionType: 'RESTORE',
                                    entityType: rev.entity_type,
                                    entityId: rev.entity_id,
                                    entityLabel: rev.entity_label,
                                    summary: `One-Click Rollback to commit #${rev.commit_hash} for ${rev.entity_label}`,
                                    previousState: rev.new_state,
                                    newState: rev.previous_state,
                                  });
                                  refreshAuditLogs();
                                  showToast('success', `Rolled back ${rev.entity_label} to commit #${rev.commit_hash} state!`, 'Revision Restored');
                                }}
                                className="px-3 py-1.5 rounded-xl text-xs font-bold bg-[#004AAD] hover:bg-[#004AAD] text-white border border-white transition-colors cursor-pointer flex items-center gap-1"
                              >
                                <RotateCcw className="w-3.5 h-3.5" />
                                <span>{deskT.restoreStateBtn}</span>
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => {
                                deleteAuditRevisionPermanently(rev.commit_hash || rev.id);
                                refreshAuditLogs();
                                showToast('info', `Permanently purged audit revision #${rev.commit_hash} (${rev.entity_label}).`, 'Permanently Deleted');
                              }}
                              className="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-white hover:bg-white text-[#004AAD] border border-[#004AAD] transition-colors cursor-pointer flex items-center gap-1"
                              title="Delete Revision Permanently"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>{deskT.deleteBtn}</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {trashVaultItems.length === 0 ? (
              <div className="p-10 text-center bg-white rounded-2xl border-2 border-dashed border-[#004AAD] text-[#004AAD] space-y-2">
                <ShieldCheck className="w-8 h-8 text-[#004AAD] mx-auto" />
                <h4 className="text-sm font-bold text-[#004AAD]">
                  {deskT.softTrashVaultTab}
                </h4>
                <p className="text-xs max-w-md mx-auto text-[#004AAD]">
                  {deskT.auditBackupSubtitle}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {trashVaultItems.map((item) => (
                  <div
                    key={item.trash_id}
                    className="p-4 rounded-2xl bg-white border-2 border-[#004AAD] flex flex-col justify-between gap-3 shadow-2xs text-[#004AAD]"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="min-w-0">
                        <span className="px-2 py-0.5 rounded bg-[#004AAD] text-white text-[10px] font-mono font-bold">
                          Commit #{item.commit_hash} &bull; {item.entity_type.toUpperCase()}
                        </span>
                        <h4 className="text-sm font-black text-[#004AAD] mt-1.5 break-words">{item.entity_label}</h4>
                        <p className="text-[11px] text-[#004AAD] font-mono">
                          {`${item.deleted_by} (${item.deleted_by_role}) • ${new Date(item.deleted_at).toLocaleString()}`}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            const restored = removeRecordFromTrashVault(item.trash_id);
                            if (restored && onRestoreAuditState) {
                              onRestoreAuditState(restored.entity_type, restored.entity_id, restored.payload, 'DELETE');
                            }
                            recordAuditMutation({
                              authorId: effectiveUser.id || 'admin-1',
                              authorName: effectiveUser.name || 'Super Admin',
                              authorRole: currentDesignation,
                              actionType: 'RESTORE',
                              entityType: item.entity_type,
                              entityId: item.entity_id,
                              entityLabel: item.entity_label,
                              summary: `Restored ${item.entity_label} from Soft-Trash Vault (commit #${item.commit_hash})`,
                              previousState: null,
                              newState: item.payload,
                            });
                            refreshAuditLogs();
                            showToast('success', `${item.entity_label} restored from Soft-Trash Vault!`, 'Vault Recovery Complete');
                          }}
                          className="px-3 py-1.5 rounded-xl bg-[#004AAD] hover:bg-[#004AAD] text-white text-xs font-bold flex items-center gap-1.5 shrink-0 cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>{deskT.restoreBtn}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            deleteTrashItemPermanently(item.trash_id);
                            refreshAuditLogs();
                            showToast('info', `Permanently deleted ${item.entity_label} from Soft-Trash Vault.`, 'Permanently Deleted');
                          }}
                          className="px-3 py-1.5 rounded-xl bg-white hover:bg-white text-[#004AAD] border-2 border-[#004AAD] text-xs font-bold flex items-center gap-1.5 shrink-0 cursor-pointer"
                          title="Delete Permanently from Vault"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>{deskT.deletePermanentlyBtn}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {selectedAuditDiff && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#004AAD]/80 backdrop-blur-xs animate-fade-in">
          <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border-2 border-[#004AAD] overflow-hidden flex flex-col max-h-[88vh] text-[#004AAD]">
            <div className="bg-[#004AAD] text-white px-6 py-4 flex items-center justify-between relative shrink-0">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-white text-[#004AAD] font-mono text-xs font-black">
                    Commit #{selectedAuditDiff.commit_hash}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider text-white">
                    {selectedAuditDiff.action_type} &bull; {selectedAuditDiff.entity_type}
                  </span>
                </div>
                <h4 className="text-base font-black text-white mt-1">
                  {selectedAuditDiff.entity_label} — {deskT.inspectDiffBtn}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAuditDiff(null)}
                className="p-2 rounded-full text-white hover:bg-[#004AAD] transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
              <div className="rounded-2xl border-2 border-[#004AAD] bg-white p-4 space-y-2 text-[#004AAD]">
                <div className="flex items-center justify-between border-b border-[#004AAD] pb-2">
                  <strong className="text-[#004AAD] font-sans font-black uppercase">
                    previous_state
                  </strong>
                  <span className="px-2 py-0.5 rounded bg-white text-[#004AAD] border border-[#004AAD] text-[10px] font-bold">
                    previous_state
                  </span>
                </div>
                <pre className="text-[11px] text-[#004AAD] whitespace-pre-wrap break-all max-h-[50vh] overflow-auto">
                  {selectedAuditDiff.previous_state
                    ? JSON.stringify(selectedAuditDiff.previous_state, null, 2)
                    : '// No prior state (New record created)'}
                </pre>
              </div>

              <div className="rounded-2xl border-2 border-[#004AAD] bg-white p-4 space-y-2 text-[#004AAD]">
                <div className="flex items-center justify-between border-b border-[#004AAD] pb-2">
                  <strong className="text-[#004AAD] font-sans font-black uppercase">
                    new_state
                  </strong>
                  <span className="px-2 py-0.5 rounded bg-[#004AAD] text-white text-[10px] font-bold">
                    new_state
                  </span>
                </div>
                <pre className="text-[11px] text-[#004AAD] whitespace-pre-wrap break-all max-h-[50vh] overflow-auto">
                  {selectedAuditDiff.new_state
                    ? JSON.stringify(selectedAuditDiff.new_state, null, 2)
                    : '// Record soft-deleted and archived in Trash Vault'}
                </pre>
              </div>
            </div>

            <div className="p-4 bg-white border-t-2 border-[#004AAD] flex items-center justify-between gap-3 text-[#004AAD]">
              <span className="text-xs font-semibold text-[#004AAD]">
                Author: {selectedAuditDiff.author_name} ({selectedAuditDiff.author_role}) &bull; IP: {selectedAuditDiff.ip_address}
              </span>
              <button
                type="button"
                onClick={() => setSelectedAuditDiff(null)}
                className="px-4 py-2 rounded-xl bg-[#004AAD] text-white text-xs font-bold cursor-pointer"
              >
                {deskT.closeBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AuditRecoverySection;
