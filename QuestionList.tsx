import { Question } from '../App';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { MessageSquare, CheckCircle2 } from 'lucide-react';

type QuestionListProps = {
  questions: Question[];
  selectedQuestion: Question | null;
  onSelectQuestion: (question: Question) => void;
};

export function QuestionList({ questions, selectedQuestion, onSelectQuestion }: QuestionListProps) {
  if (questions.length === 0) {
    return (
      <div className="text-center py-12">
        <MessageSquare className="w-12 h-12 text-gray-300 mx-auto mb-3" />
        <p className="text-gray-500">まだ質問がありません</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {questions.map((question) => {
        const isSelected = selectedQuestion?.id === question.id;
        const userInitial = question.userName.charAt(0);

        return (
          <Card
            key={question.id}
            className={`p-4 cursor-pointer transition-all hover:shadow-md ${
              isSelected ? 'ring-2 ring-blue-500 bg-blue-50' : ''
            }`}
            onClick={() => onSelectQuestion(question)}
          >
            <div className="flex items-start gap-3">
              <Avatar className="w-10 h-10">
                <AvatarFallback className="bg-gradient-to-br from-blue-400 to-indigo-500 text-white">
                  {userInitial}
                </AvatarFallback>
              </Avatar>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-gray-900 text-sm">{question.userName}</span>
                  <span className="text-gray-400 text-xs">
                    {formatTimestamp(question.timestamp)}
                  </span>
                  {question.status === 'answered' ? (
                    <Badge variant="default" className="gap-1 bg-green-500">
                      <CheckCircle2 className="w-3 h-3" />
                      回答済み
                    </Badge>
                  ) : (
                    <Badge variant="secondary" className="gap-1">
                      <MessageSquare className="w-3 h-3" />
                      未回答
                    </Badge>
                  )}
                </div>

                <p className="text-gray-700 text-sm line-clamp-2">{question.text}</p>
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
