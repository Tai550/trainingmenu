import { MenuRequest } from '../App';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { 
  Target, 
  Calendar, 
  Activity, 
  AlertCircle, 
  CheckCircle2, 
  Clock,
  Dumbbell,
  FileEdit
} from 'lucide-react';

type MenuDetailProps = {
  request: MenuRequest | null;
  viewMode: 'user' | 'trainer';
  onCreateMenu: () => void;
};

export function MenuDetail({ request, viewMode, onCreateMenu }: MenuDetailProps) {
  if (!request) {
    return (
      <Card className="p-8 border-2 border-gray-200">
        <div className="text-center">
          <Dumbbell className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 text-sm">リクエストを選択してください</p>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {/* Request Info Card */}
      <Card className="p-4 border-2 border-gray-900">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-gray-900">リクエスト詳細</h3>
          {request.status === 'completed' ? (
            <Badge className="gap-1 bg-black">
              <CheckCircle2 className="w-3 h-3" />
              完成
            </Badge>
          ) : (
            <Badge variant="outline" className="gap-1 border-black">
              <Clock className="w-3 h-3" />
              作成待ち
            </Badge>
          )}
        </div>

        <div className="space-y-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Target className="w-4 h-4 text-black" />
              <span className="text-gray-600 text-sm">目標</span>
            </div>
            <p className="text-gray-900 text-sm pl-6">{request.goal}</p>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-1">
              <Activity className="w-4 h-4 text-black" />
              <span className="text-gray-600 text-sm">現在のレベル</span>
            </div>
            <p className="text-gray-900 text-sm pl-6">{getLevelLabel(request.currentLevel)}</p>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-1">
              <Calendar className="w-4 h-4 text-black" />
              <span className="text-gray-600 text-sm">利用可能時間</span>
            </div>
            <p className="text-gray-900 text-sm pl-6">{request.availability}</p>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-1">
              <Dumbbell className="w-4 h-4 text-black" />
              <span className="text-gray-600 text-sm">利用可能な設備</span>
            </div>
            <div className="pl-6">
              {request.equipment.length > 0 ? (
                <div className="flex flex-wrap gap-1">
                  {request.equipment.map((eq, idx) => (
                    <Badge key={idx} variant="outline" className="text-xs border-gray-400">
                      {eq}
                    </Badge>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-sm">なし（自重のみ）</p>
              )}
            </div>
          </div>

          {request.concerns && (
            <div>
              <div className="flex items-center gap-2 mb-1">
                <AlertCircle className="w-4 h-4 text-black" />
                <span className="text-gray-600 text-sm">懸念事項・質問</span>
              </div>
              <p className="text-gray-700 text-sm pl-6 bg-gray-100 p-3 border-l-2 border-black">
                {request.concerns}
              </p>
            </div>
          )}
        </div>

        {viewMode === 'trainer' && request.status === 'pending' && (
          <>
            <Separator className="my-4" />
            <Button onClick={onCreateMenu} className="w-full gap-2 h-11">
              <FileEdit className="w-4 h-4" />
              メニューを作成
            </Button>
          </>
        )}
      </Card>

      {/* Training Menu Card */}
      {request.menu && (
        <Card className="p-4 border-2 border-black">
          <div className="mb-4">
            <h3 className="text-gray-900 mb-1">{request.menu.title}</h3>
            <p className="text-gray-600 text-sm">{request.menu.description}</p>
          </div>

          <Separator className="my-4 bg-gray-900" />

          <div className="space-y-3">
            {request.menu.exercises.map((exercise, idx) => (
              <div key={idx} className="bg-gray-100 p-4 border-2 border-gray-300">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-gray-900">{exercise.name}</h4>
                  <Badge variant="outline" className="text-xs border-black">
                    #{idx + 1}
                  </Badge>
                </div>
                
                <div className="grid grid-cols-3 gap-2 mb-2 text-sm">
                  <div>
                    <span className="text-gray-500 text-xs block">セット</span>
                    <span className="text-gray-900">{exercise.sets}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 text-xs block">回数</span>
                    <span className="text-gray-900">{exercise.reps}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 text-xs block">休憩</span>
                    <span className="text-gray-900">{exercise.rest}</span>
                  </div>
                </div>

                {exercise.notes && (
                  <p className="text-gray-600 text-xs bg-white p-2 border border-gray-200">
                    {exercise.notes}
                  </p>
                )}
              </div>
            ))}
          </div>

          {request.menu.trainerNotes && (
            <>
              <Separator className="my-4 bg-gray-900" />
              <div className="bg-gray-900 text-white p-4 border-2 border-black">
                <div className="flex items-center gap-2 mb-2">
                  <AlertCircle className="w-4 h-4" />
                  <span className="text-sm">トレーナーからのアドバイス</span>
                </div>
                <p className="text-sm whitespace-pre-wrap opacity-90">
                  {request.menu.trainerNotes}
                </p>
              </div>
            </>
          )}
        </Card>
      )}
    </div>
  );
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
