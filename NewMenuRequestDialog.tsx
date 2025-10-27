import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Checkbox } from './ui/checkbox';
import { MenuRequest } from '../App';

type NewMenuRequestDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (request: Omit<MenuRequest, 'id' | 'timestamp' | 'status'>) => void;
};

const EQUIPMENT_OPTIONS = [
  'ダンベル',
  'バーベル',
  'ベンチ',
  'ヨガマット',
  'レジスタンスバンド',
  'パワーラック',
  'ケトルベル',
];

export function NewMenuRequestDialog({ open, onOpenChange, onSubmit }: NewMenuRequestDialogProps) {
  const [userName, setUserName] = useState('');
  const [goal, setGoal] = useState('');
  const [currentLevel, setCurrentLevel] = useState<'beginner' | 'intermediate' | 'advanced'>('beginner');
  const [equipment, setEquipment] = useState<string[]>([]);
  const [availability, setAvailability] = useState('');
  const [concerns, setConcerns] = useState('');

  const handleSubmit = () => {
    if (goal.trim() && availability.trim()) {
      onSubmit({
        userName: userName.trim() || '匿名ユーザー',
        goal,
        currentLevel,
        equipment,
        availability,
        concerns,
      });
      // Reset form
      setUserName('');
      setGoal('');
      setCurrentLevel('beginner');
      setEquipment([]);
      setAvailability('');
      setConcerns('');
      onOpenChange(false);
    }
  };

  const toggleEquipment = (item: string) => {
    setEquipment((prev) =>
      prev.includes(item) ? prev.filter((e) => e !== item) : [...prev, item]
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto border-2 border-black">
        <DialogHeader>
          <DialogTitle>トレーニングメニューを依頼</DialogTitle>
          <DialogDescription>
            あなたの目標や状況を教えてください
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="userName">ニックネーム（任意）</Label>
            <Input
              id="userName"
              placeholder="匿名ユーザー"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="border-2 border-gray-300 focus:border-black"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="goal">トレーニングの目標 *</Label>
            <Textarea
              id="goal"
              placeholder="例：体脂肪を減らしながら筋肉をつけたい"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="min-h-20 border-2 border-gray-300 focus:border-black"
            />
          </div>

          <div className="space-y-2">
            <Label>現在のレベル *</Label>
            <RadioGroup value={currentLevel} onValueChange={(value: any) => setCurrentLevel(value)}>
              <div className="flex items-center space-x-2 p-3 border-2 border-gray-300">
                <RadioGroupItem value="beginner" id="beginner" />
                <Label htmlFor="beginner" className="cursor-pointer flex-1">
                  初級（運動経験が少ない）
                </Label>
              </div>
              <div className="flex items-center space-x-2 p-3 border-2 border-gray-300">
                <RadioGroupItem value="intermediate" id="intermediate" />
                <Label htmlFor="intermediate" className="cursor-pointer flex-1">
                  中級（定期的に運動している）
                </Label>
              </div>
              <div className="flex items-center space-x-2 p-3 border-2 border-gray-300">
                <RadioGroupItem value="advanced" id="advanced" />
                <Label htmlFor="advanced" className="cursor-pointer flex-1">
                  上級（長期間トレーニングしている）
                </Label>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <Label>利用可能な設備</Label>
            <div className="grid grid-cols-1 gap-2">
              {EQUIPMENT_OPTIONS.map((item) => (
                <div key={item} className="flex items-center space-x-2 p-3 border-2 border-gray-300">
                  <Checkbox
                    id={item}
                    checked={equipment.includes(item)}
                    onCheckedChange={() => toggleEquipment(item)}
                  />
                  <Label htmlFor={item} className="cursor-pointer flex-1 text-sm">
                    {item}
                  </Label>
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-500">何も選択しない場合は自重トレーニングになります</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="availability">利用可能時間 *</Label>
            <Input
              id="availability"
              placeholder="例：週3回、各30分程度"
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
              className="border-2 border-gray-300 focus:border-black"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="concerns">懸念事項・質問（任意）</Label>
            <Textarea
              id="concerns"
              placeholder="例：腰痛があるので負担の少ないメニューを希望"
              value={concerns}
              onChange={(e) => setConcerns(e.target.value)}
              className="min-h-24 border-2 border-gray-300 focus:border-black"
            />
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)} className="border-2 border-gray-300">
            キャンセル
          </Button>
          <Button 
            onClick={handleSubmit} 
            disabled={!goal.trim() || !availability.trim()}
            className="bg-black text-white"
          >
            依頼を送信
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
