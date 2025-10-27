import { useState } from 'react';
import { Question } from '../App';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { MessageSquare, CheckCircle2, Send } from 'lucide-react';

type QuestionDetailProps = {
  question: Question | null;
  viewMode: 'user' | 'trainer';
  onAddAnswer: (questionId: string, answerText: string) => void;
};

export function QuestionDetail({ question, viewMode, onAddAnswer }: QuestionDetailProps) {
  const [answerText, setAnswerText] = useState('');

  if (!question) {
    return (
      <Card className="p-8">
        <div className="text-center">
          <MessageSquare className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">質問を選択してください</p>
        </div>
      </Card>
    );
  }

  const handleSubmitAnswer = () => {
    if (answerText.trim()) {
      onAddAnswer(question.id, answerText);
      setAnswerText('');
    }
  };

  const userInitial = question.userName.charAt(0);

  return (
    <Card className="p-6">
      <h3 className="text-gray-900 mb-4">質問詳細</h3>

      {/* Question */}
      <div className="mb-6">
        <div className="flex items-start gap-3 mb-3">
          <Avatar className="w-10 h-10">
            <AvatarFallback className="bg-gradient-to-br from-blue-400 to-indigo-500 text-white">
              {userInitial}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-gray-900 text-sm">{question.userName}</span>
              {question.status === 'answered' ? (
                <Badge variant="default" className="gap-1 bg-green-500 text-xs">
                  <CheckCircle2 className="w-3 h-3" />
                  回答済み
                </Badge>
              ) : (
                <Badge variant="secondary" className="gap-1 text-xs">
                  <MessageSquare className="w-3 h-3" />
                  未回答
                </Badge>
              )}
            </div>
            <p className="text-gray-500 text-xs mb-2">
              {question.timestamp.toLocaleDateString('ja-JP', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </p>
          </div>
        </div>
        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
          <p className="text-gray-700 text-sm whitespace-pre-wrap">{question.text}</p>
        </div>
      </div>

      {/* Answer */}
      {question.answer && (
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-1.5 rounded-full">
              <CheckCircle2 className="w-4 h-4 text-white" />
            </div>
            <span className="text-gray-900 text-sm">トレーナーの回答</span>
          </div>
          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
            <p className="text-gray-700 text-sm whitespace-pre-wrap mb-2">{question.answer.text}</p>
            <p className="text-gray-500 text-xs">
              {question.answer.timestamp.toLocaleDateString('ja-JP', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </p>
          </div>
        </div>
      )}

      {/* Answer Form (Trainer only) */}
      {viewMode === 'trainer' && question.status === 'pending' && (
        <div>
          <label className="text-gray-900 text-sm mb-2 block">回答を入力</label>
          <Textarea
            placeholder="回答を入力してください..."
            value={answerText}
            onChange={(e) => setAnswerText(e.target.value)}
            className="mb-3 min-h-32"
          />
          <Button
            onClick={handleSubmitAnswer}
            disabled={!answerText.trim()}
            className="w-full gap-2"
          >
            <Send className="w-4 h-4" />
            回答を送信
          </Button>
        </div>
      )}
    </Card>
  );
}
