import { MenuRequest } from '../App';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Clock, CheckCircle2, Target, Calendar, ChevronRight } from 'lucide-react';

type MenuRequestListProps = {
  requests: MenuRequest[];
  selectedRequest: MenuRequest | null;
  onSelectRequest: (request: MenuRequest) => void;
};

export function MenuRequestList({ requests, selectedRequest, onSelectRequest }: MenuRequestListProps) {
  if (requests.length === 0) {
    return (
      <div className="text-center py-16">
        <Target className="w-12 h-12 text-gray-300 mx-auto mb-3" />
        <p className="text-gray-500 text-sm">まだリクエストがありません</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {requests.map((request) => {
        const isSelected = selectedRequest?.id === request.id;

        return (
          <Card
            key={request.id}
            className={`p-4 cursor-pointer transition-all border-2 ${
              isSelected ? 'border-black bg-gray-50' : 'border-gray-200'
            }`}
            onClick={() => onSelectRequest(request)}
          >
            <div className="flex items-start gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-gray-900">{request.userName}</span>
                    {request.status === 'completed' ? (
                      <Badge variant="default" className="gap-1 bg-black text-white">
                        <CheckCircle2 className="w-3 h-3" />
                        完成
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="gap-1 border-black">
                        <Clock className="w-3 h-3" />
                        作成待ち
                      </Badge>
                    )}
                    <Badge variant="outline" className="text-xs border-gray-300">
                      {getLevelLabel(request.currentLevel)}
                    </Badge>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
                </div>

                <div className="flex items-start gap-2 mb-2">
                  <Target className="w-4 h-4 text-gray-900 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-700 text-sm line-clamp-2">{request.goal}</p>
                </div>

                <div className="flex items-center gap-3 text-xs text-gray-500 flex-wrap">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {request.availability}
                  </div>
                  <div className="text-xs">
                    {formatTimestamp(request.timestamp)}
                  </div>
                </div>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}

function formatTimestamp(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'たった今';
  if (diffMins < 60) return `${diffMins}分前`;
  if (diffHours < 24) return `${diffHours}時間前`;
  if (diffDays < 7) return `${diffDays}日前`;

  return date.toLocaleDateString('ja-JP', {
    month: 'short',
    day: 'numeric',
  });
}

function getLevelLabel(level: string): string {
  switch (level) {
    case 'beginner':
      return '初級';
    case 'intermediate':
      return '中級';
    case 'advanced':
      return '上級';
    default:
      return level;
  }
}
