import { useState } from 'react';
import { MenuRequestList } from './components/MenuRequestList';
import { MenuDetail } from './components/MenuDetail';
import { NewMenuRequestDialog } from './components/NewMenuRequestDialog';
import { CreateMenuDialog } from './components/CreateMenuDialog';
import { Button } from './components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Dumbbell, Plus, Menu } from 'lucide-react';
import { Sheet, SheetContent, SheetTitle, SheetDescription } from './components/ui/sheet';

export type Exercise = {
  name: string;
  sets: number;
  reps: string;
  rest: string;
  notes?: string;
};

export type TrainingMenu = {
  title: string;
  description: string;
  exercises: Exercise[];
  trainerNotes: string;
  timestamp: Date;
};

export type MenuRequest = {
  id: string;
  userName: string;
  goal: string;
  currentLevel: 'beginner' | 'intermediate' | 'advanced';
  equipment: string[];
  availability: string;
  concerns: string;
  timestamp: Date;
  status: 'pending' | 'completed';
  menu?: TrainingMenu;
};

const MOCK_REQUESTS: MenuRequest[] = [
  {
    id: '1',
    userName: '太郎',
    goal: '体脂肪を減らしながら筋肉をつけたい',
    currentLevel: 'beginner',
    equipment: ['ダンベル', 'ヨガマット'],
    availability: '週3回、各30分程度',
    concerns: '腰痛があるので、腰に負担がかかる動きは避けたい',
    timestamp: new Date('2025-10-25T10:00:00'),
    status: 'completed',
    menu: {
      title: '初心者向け脂肪燃焼＆筋力アッププログラム',
      description: '腰に負担をかけずに、全身をバランスよく鍛えるメニューです。週3回、休息日を挟んで実施してください。',
      exercises: [
        {
          name: 'スクワット（自重）',
          sets: 3,
          reps: '12-15回',
          rest: '60秒',
          notes: '膝がつま先より前に出ないように注意。腰は反らさず、ニュートラルな位置を保つ。',
        },
        {
          name: 'プッシュアップ（膝つき可）',
          sets: 3,
          reps: '10-12回',
          rest: '60秒',
          notes: '体幹を真っ直ぐに保ち、肘は45度に開く。膝をついても効果は十分です。',
        },
        {
          name: 'ダンベルロウ',
          sets: 3,
          reps: '12回/片側',
          rest: '60秒',
          notes: '背中を丸めず、肩甲骨を寄せることを意識。腰に違和感があれば重量を軽くしてください。',
        },
        {
          name: 'プランク',
          sets: 3,
          reps: '30秒',
          rest: '45秒',
          notes: '腰が反らないように注意。お腹に力を入れて体を一直線に保つ。',
        },
        {
          name: 'マウンテンクライマー',
          sets: 3,
          reps: '20回',
          rest: '60秒',
          notes: '有酸素運動として脂肪燃焼効果が高い。テンポよく動かしましょう。',
        },
      ],
      trainerNotes: '最初の2週間は軽めの重量で、フォームの習得を優先してください。慣れてきたら少しずつ強度を上げていきましょう。トレーニング前後のストレッチも忘れずに。腰に痛みを感じたら無理をせず、すぐに中止してください。',
      timestamp: new Date('2025-10-25T15:30:00'),
    },
  },
  {
    id: '2',
    userName: '花子',
    goal: '上半身、特に二の腕を引き締めたい',
    currentLevel: 'intermediate',
    equipment: ['ダンベル', 'レジスタンスバンド', 'ベンチ'],
    availability: '週4回、各45分',
    concerns: 'YouTubeで見たトレーニングをやっているが、効果が感じられない',
    timestamp: new Date('2025-10-26T14:20:00'),
    status: 'completed',
    menu: {
      title: '上半身集中プログラム - 二の腕特化',
      description: '二の腕（上腕三頭筋）を中心に、上半身全体を引き締めるメニューです。週4回、連続2日やったら1日休むペースで。',
      exercises: [
        {
          name: 'ダンベルオーバーヘッドエクステンション',
          sets: 4,
          reps: '15回',
          rest: '45秒',
          notes: '二の腕（上腕三頭筋）に効かせる基本種目。肘の位置を固定して、前腕だけを動かす。',
        },
        {
          name: 'トライセップスディップス',
          sets: 3,
          reps: '12-15回',
          rest: '60秒',
          notes: 'ベンチを使用。二の腕への効果が非常に高い。肘を後ろに引くイメージで。',
        },
        {
          name: 'ダンベルキックバック',
          sets: 3,
          reps: '15回/片側',
          rest: '45秒',
          notes: '二の腕の形を整える仕上げ種目。肘を体側に固定し、収縮を意識。',
        },
        {
          name: 'バンドプッシュダウン',
          sets: 3,
          reps: '20回',
          rest: '45秒',
          notes: 'レジスタンスバンドを使用。最後まで押し切って、1秒キープ。',
        },
        {
          name: 'ダイヤモンドプッシュアップ',
          sets: 3,
          reps: '8-10回',
          rest: '75秒',
          notes: '両手を近づけて三角形を作る。二の腕と胸に効く複合種目。',
        },
      ],
      trainerNotes: 'YouTubeのトレーニングで効果が出ない理由は、おそらく「効かせる」意識が弱いためです。重量を重くするより、ターゲットの筋肉に効いているか常に意識してください。各セットで筋肉がパンパンになるまで追い込みましょう。タンパク質摂取も重要です（体重×1.5-2g/日）。',
      timestamp: new Date('2025-10-26T18:00:00'),
    },
  },
  {
    id: '3',
    userName: '匿名ユーザー',
    goal: '自宅で全身を鍛えたい',
    currentLevel: 'beginner',
    equipment: ['なし（自重のみ）'],
    availability: '毎日20分',
    concerns: '運動経験がほとんどなく、何から始めればいいかわからない',
    timestamp: new Date('2025-10-27T09:15:00'),
    status: 'pending',
  },
  {
    id: '4',
    userName: '健太',
    goal: '筋肥大を目指したい',
    currentLevel: 'advanced',
    equipment: ['バーベル', 'ダンベル', 'ベンチ', 'パワーラック'],
    availability: '週5回、各60-90分',
    concerns: '現在のメニューで停滞期に入っている。新しい刺激が欲しい',
    timestamp: new Date('2025-10-27T11:30:00'),
    status: 'pending',
  },
];

export default function App() {
  const [viewMode, setViewMode] = useState<'user' | 'trainer'>('user');
  const [requests, setRequests] = useState<MenuRequest[]>(MOCK_REQUESTS);
  const [selectedRequest, setSelectedRequest] = useState<MenuRequest | null>(null);
  const [isNewRequestOpen, setIsNewRequestOpen] = useState(false);
  const [isCreateMenuOpen, setIsCreateMenuOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const handleAddRequest = (request: Omit<MenuRequest, 'id' | 'timestamp' | 'status'>) => {
    const newRequest: MenuRequest = {
      ...request,
      id: Date.now().toString(),
      timestamp: new Date(),
      status: 'pending',
    };
    setRequests([newRequest, ...requests]);
  };

  const handleCreateMenu = (requestId: string, menu: TrainingMenu) => {
    setRequests(
      requests.map((r) =>
        r.id === requestId
          ? {
              ...r,
              status: 'completed' as const,
              menu,
            }
          : r
      )
    );
    if (selectedRequest?.id === requestId) {
      setSelectedRequest({
        ...selectedRequest,
        status: 'completed',
        menu,
      });
    }
    setIsCreateMenuOpen(false);
  };

  const handleSelectRequest = (request: MenuRequest) => {
    setSelectedRequest(request);
    setIsDetailOpen(true);
  };

  const pendingRequests = requests.filter((r) => r.status === 'pending');
  const completedRequests = requests.filter((r) => r.status === 'completed');

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-black text-white border-b-2 border-gray-900 sticky top-0 z-40">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Dumbbell className="w-5 h-5" />
              <div>
                <h1 className="text-white text-sm">トレーニングメニュー</h1>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === 'user' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('user')}
                className="h-8 text-xs"
              >
                ユーザー
              </Button>
              <Button
                variant={viewMode === 'trainer' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('trainer')}
                className="h-8 text-xs"
              >
                トレーナー
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pb-20">
        <div className="p-4">
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-4 h-9">
              <TabsTrigger value="all" className="text-xs">
                すべて ({requests.length})
              </TabsTrigger>
              <TabsTrigger value="pending" className="text-xs">
                作成待ち ({pendingRequests.length})
              </TabsTrigger>
              <TabsTrigger value="completed" className="text-xs">
                完成 ({completedRequests.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="mt-0">
              <MenuRequestList
                requests={requests}
                selectedRequest={selectedRequest}
                onSelectRequest={handleSelectRequest}
              />
            </TabsContent>

            <TabsContent value="pending" className="mt-0">
              <MenuRequestList
                requests={pendingRequests}
                selectedRequest={selectedRequest}
                onSelectRequest={handleSelectRequest}
              />
            </TabsContent>

            <TabsContent value="completed" className="mt-0">
              <MenuRequestList
                requests={completedRequests}
                selectedRequest={selectedRequest}
                onSelectRequest={handleSelectRequest}
              />
            </TabsContent>
          </Tabs>
        </div>
      </main>

      {/* Bottom Navigation */}
      {viewMode === 'user' && (
        <div className="fixed bottom-0 left-0 right-0 bg-black text-white border-t-2 border-gray-900 p-4">
          <Button 
            onClick={() => setIsNewRequestOpen(true)} 
            className="w-full h-12 gap-2"
            size="lg"
          >
            <Plus className="w-5 h-5" />
            メニューを依頼
          </Button>
        </div>
      )}

      {/* Detail Sheet */}
      <Sheet open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <SheetContent side="bottom" className="h-[90vh] overflow-y-auto p-0">
          <SheetTitle className="sr-only">
            {selectedRequest ? `${selectedRequest.userName}さんのリクエスト` : 'リクエスト詳細'}
          </SheetTitle>
          <SheetDescription className="sr-only">
            トレーニングメニューリクエストの詳細情報
          </SheetDescription>
          <div className="p-4">
            <MenuDetail
              request={selectedRequest}
              viewMode={viewMode}
              onCreateMenu={() => {
                setIsDetailOpen(false);
                setIsCreateMenuOpen(true);
              }}
            />
          </div>
        </SheetContent>
      </Sheet>

      {/* New Request Dialog */}
      <NewMenuRequestDialog
        open={isNewRequestOpen}
        onOpenChange={setIsNewRequestOpen}
        onSubmit={handleAddRequest}
      />

      {/* Create Menu Dialog */}
      {selectedRequest && (
        <CreateMenuDialog
          open={isCreateMenuOpen}
          onOpenChange={setIsCreateMenuOpen}
          request={selectedRequest}
          onSubmit={(menu) => handleCreateMenu(selectedRequest.id, menu)}
        />
      )}
    </div>
  );
}
