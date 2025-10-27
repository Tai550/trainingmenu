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

type NewQuestionDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (text: string, userName: string) => void;
};

export function NewQuestionDialog({ open, onOpenChange, onSubmit }: NewQuestionDialogProps) {
  const [userName, setUserName] = useState('');
  const [questionText, setQuestionText] = useState('');

  const handleSubmit = () => {
    if (questionText.trim()) {
      onSubmit(questionText, userName.trim() || '匿名ユーザー');
      setUserName('');
      setQuestionText('');
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>新しい質問を投稿</DialogTitle>
          <DialogDescription>
            パーソナルトレーナーに質問したいことを入力してください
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
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="question">質問内容</Label>
            <Textarea
              id="question"
              placeholder="例：ダイエットを始めたいのですが、何から始めればよいでしょうか？"
              value={questionText}
              onChange={(e) => setQuestionText(e.target.value)}
              className="min-h-32"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            キャンセル
          </Button>
          <Button onClick={handleSubmit} disabled={!questionText.trim()}>
            質問を投稿
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
