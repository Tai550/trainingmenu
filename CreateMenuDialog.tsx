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
import { Card } from './ui/card';
import { Separator } from './ui/separator';
import { MenuRequest, TrainingMenu, Exercise } from '../App';
import { Plus, Trash2, Target } from 'lucide-react';

type CreateMenuDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  request: MenuRequest;
  onSubmit: (menu: TrainingMenu) => void;
};

export function CreateMenuDialog({ open, onOpenChange, request, onSubmit }: CreateMenuDialogProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [exercises, setExercises] = useState<Exercise[]>([
    { name: '', sets: 3, reps: '10-12回', rest: '60秒', notes: '' },
  ]);
  const [trainerNotes, setTrainerNotes] = useState('');

  const handleSubmit = () => {
    const validExercises = exercises.filter((e) => e.name.trim());
    if (title.trim() && description.trim() && validExercises.length > 0) {
      onSubmit({
        title,
        description,
        exercises: validExercises,
        trainerNotes,
        timestamp: new Date(),
      });
      // Reset form
      setTitle('');
      setDescription('');
      setExercises([{ name: '', sets: 3, reps: '10-12回', rest: '60秒', notes: '' }]);
      setTrainerNotes('');
    }
  };

  const addExercise = () => {
    setExercises([...exercises, { name: '', sets: 3, reps: '10-12回', rest: '60秒', notes: '' }]);
  };

  const removeExercise = (index: number) => {
    setExercises(exercises.filter((_, i) => i !== index));
  };

  const updateExercise = (index: number, field: keyof Exercise, value: string | number) => {
    setExercises(
      exercises.map((ex, i) => (i === index ? { ...ex, [field]: value } : ex))
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto border-2 border-black">
        <DialogHeader>
          <DialogTitle>トレーニングメニューを作成</DialogTitle>
          <DialogDescription>
            {request.userName}さんの目標に合わせたメニューを作成
          </DialogDescription>
        </DialogHeader>

        {/* Request Summary */}
        <Card className="p-4 bg-gray-100 border-2 border-gray-300">
          <div className="flex items-start gap-2">
            <Target className="w-4 h-4 text-black flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm text-gray-900 mb-1">
                <span className="text-gray-600">目標:</span> {request.goal}
              </p>
              <p className="text-xs text-gray-600">
                {getLevelLabel(request.currentLevel)} / {request.availability}
              </p>
            </div>
          </div>
        </Card>

        <Separator className="bg-gray-300" />

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">メニュータイトル *</Label>
            <Input
              id="title"
              placeholder="例：初心者向け脂肪燃焼プログラム"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="border-2 border-gray-300"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">メニュー説明 *</Label>
            <Textarea
              id="description"
              placeholder="このメニューの概要を説明してください"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="min-h-20 border-2 border-gray-300"
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>エクササイズ *</Label>
              <Button type="button" variant="outline" size="sm" onClick={addExercise} className="gap-2 border-2 border-gray-300 h-8">
                <Plus className="w-4 h-4" />
                追加
              </Button>
            </div>

            {exercises.map((exercise, index) => (
              <Card key={index} className="p-4 bg-gray-50 border-2 border-gray-300">
                <div className="flex items-start justify-between mb-3">
                  <span className="text-sm text-gray-900">エクササイズ {index + 1}</span>
                  {exercises.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeExercise(index)}
                      className="h-6 w-6 p-0 text-black hover:bg-gray-200"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  )}
                </div>

                <div className="space-y-3">
                  <Input
                    placeholder="エクササイズ名（例：スクワット）"
                    value={exercise.name}
                    onChange={(e) => updateExercise(index, 'name', e.target.value)}
                    className="border-2 border-gray-300"
                  />

                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <Label className="text-xs">セット数</Label>
                      <Input
                        type="number"
                        min="1"
                        value={exercise.sets}
                        onChange={(e) => updateExercise(index, 'sets', parseInt(e.target.value) || 1)}
                        className="border-2 border-gray-300"
                      />
                    </div>
                    <div>
                      <Label className="text-xs">回数</Label>
                      <Input
                        placeholder="10-12回"
                        value={exercise.reps}
                        onChange={(e) => updateExercise(index, 'reps', e.target.value)}
                        className="border-2 border-gray-300"
                      />
                    </div>
                    <div>
                      <Label className="text-xs">休憩</Label>
                      <Input
                        placeholder="60秒"
                        value={exercise.rest}
                        onChange={(e) => updateExercise(index, 'rest', e.target.value)}
                        className="border-2 border-gray-300"
                      />
                    </div>
                  </div>

                  <Textarea
                    placeholder="フォームのポイント、注意点など（任意）"
                    value={exercise.notes}
                    onChange={(e) => updateExercise(index, 'notes', e.target.value)}
                    className="min-h-16 text-sm border-2 border-gray-300"
                  />
                </div>
              </Card>
            ))}
          </div>

          <div className="space-y-2">
            <Label htmlFor="trainerNotes">トレーナーからのアドバイス（任意）</Label>
            <Textarea
              id="trainerNotes"
              placeholder="全体的なアドバイス、食事や休養についてなど"
              value={trainerNotes}
              onChange={(e) => setTrainerNotes(e.target.value)}
              className="min-h-24 border-2 border-gray-300"
            />
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)} className="border-2 border-gray-300">
            キャンセル
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={!title.trim() || !description.trim() || !exercises.some((e) => e.name.trim())}
            className="bg-black text-white"
          >
            メニューを送信
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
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
