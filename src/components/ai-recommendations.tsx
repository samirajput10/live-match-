'use client';

import {useState, useTransition} from 'react';
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '@/components/ui/card';
import {Button} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import {Badge} from '@/components/ui/badge';
import {History, Loader2, Sparkles, TrendingUp, Wand2, X} from 'lucide-react';
import {getAiRecommendations} from '@/app/actions';
import {useToast} from '@/hooks/use-toast';
import {ScrollArea} from './ui/scroll-area';
import Image from 'next/image';
import {PlaceHolderImages} from '@/lib/placeholder-images';

const initialTrending = ['The Crown', 'The Mandalorian', 'Stranger Things', 'The Witcher'];

export function AiRecommendations() {
  const [history, setHistory] = useState<string[]>(['The Crown', 'Stranger Things']);
  const [newHistoryItem, setNewHistoryItem] = useState('');
  const [recommendations, setRecommendations] = useState<string[]>([]);
  const [isPending, startTransition] = useTransition();
  const {toast} = useToast();

  const handleGetRecommendations = () => {
    startTransition(async () => {
      const result = await getAiRecommendations({
        trendingStreams: initialTrending,
        viewingHistory: history,
      });

      if (result.error) {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.error,
        });
        setRecommendations([]);
      } else {
        setRecommendations(result.recommendations || []);
        toast({
          title: 'Success!',
          description: 'Here are your new recommendations.',
        });
      }
    });
  };

  const addToHistory = () => {
    if (newHistoryItem && !history.includes(newHistoryItem)) {
      setHistory([...history, newHistoryItem]);
      setNewHistoryItem('');
    }
  };

  const removeFromHistory = (item: string) => {
    setHistory(history.filter(h => h !== item));
  };

  const getImageForShow = (showTitle: string) => {
    const slug = showTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const image = PlaceHolderImages.find(img => img.id === slug);
    return image || PlaceHolderImages[0];
  };

  return (
    <div className="flex h-full flex-col space-y-4 p-4">
      <div className="flex items-center gap-2">
        <Sparkles className="h-6 w-6 text-primary" />
        <h2 className="text-2xl font-bold">AI Recommendations</h2>
      </div>

      <ScrollArea className="flex-1 pr-4">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <TrendingUp className="h-5 w-5" />
                Trending Now
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {initialTrending.map(item => (
                <Badge key={item} variant="secondary">
                  {item}
                </Badge>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <History className="h-5 w-5" />
                Your Viewing History
              </CardTitle>
              <CardDescription>Add shows to your history to improve recommendations.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Input
                  placeholder="e.g., The Office"
                  value={newHistoryItem}
                  onChange={e => setNewHistoryItem(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && addToHistory()}
                />
                <Button onClick={() => addToHistory()}>Add</Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {history.length > 0 ? (
                  history.map(item => (
                    <Badge key={item} variant="outline" className="flex items-center gap-1 pr-1">
                      {item}
                      <button
                        onClick={() => removeFromHistory(item)}
                        className="rounded-full p-0.5 text-muted-foreground transition-colors hover:bg-destructive/20 hover:text-foreground"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">Your history is empty.</p>
                )}
              </div>
            </CardContent>
          </Card>

          <Button onClick={handleGetRecommendations} disabled={isPending} className="w-full py-6 text-lg">
            {isPending ? (
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            ) : (
              <Wand2 className="mr-2 h-5 w-5" />
            )}
            Generate Recommendations
          </Button>

          {recommendations.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">For You</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-4">
                {recommendations.map(rec => {
                  const image = getImageForShow(rec);
                  return (
                    <Card key={rec} className="group overflow-hidden">
                      <div className="relative aspect-[2/3]">
                        {image && (
                          <Image
                            src={image.imageUrl}
                            alt={image.description}
                            fill
                            className="object-cover transition-transform group-hover:scale-105"
                            data-ai-hint={image.imageHint}
                          />
                        )}
                        <div className="absolute bottom-0 w-full bg-gradient-to-t from-black/80 to-transparent p-2">
                          <p className="truncate font-semibold text-white">{rec}</p>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </CardContent>
            </Card>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
