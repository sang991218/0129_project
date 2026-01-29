// src/features/recipe-detail/ui/PhotoUploadModal.tsx
'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { usePhotoUpload } from '../model/useRecipeDetail';
import { Camera } from 'lucide-react';

interface PhotoUploadModalProps {
  recipeId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function PhotoUploadModal({
  recipeId,
  open,
  onOpenChange,
}: PhotoUploadModalProps) {
  const [file, setFile] = useState<File | null>(null);
  const [caption, setCaption] = useState('');
  const [preview, setPreview] = useState<string | null>(null);
  const mutation = usePhotoUpload(recipeId);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleSubmit = () => {
    if (!file) return;

    mutation.mutate(
      { file, caption: caption || undefined },
      {
        onSuccess: () => {
          setFile(null);
          setCaption('');
          setPreview(null);
          onOpenChange(false);
        },
      }
    );
  };

  const handleCancel = () => {
    setFile(null);
    setCaption('');
    setPreview(null);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-gray-900 border-white/10 text-white">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Camera className="w-5 h-5 text-purple-400" />
            요리 사진 업로드
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* File input */}
          <div>
            <Label htmlFor="photo" className="text-gray-300">
              사진 선택
            </Label>
            <Input
              id="photo"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileChange}
              className="bg-white/[0.05] border-white/10 text-white"
            />
            <p className="text-xs text-gray-500 mt-1">
              JPEG, PNG, WebP (최대 5MB)
            </p>
          </div>

          {/* Preview */}
          {preview && (
            <div className="relative aspect-video w-full rounded-lg overflow-hidden bg-gray-800">
              <img
                src={preview}
                alt="Preview"
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Caption */}
          <div>
            <Label htmlFor="caption" className="text-gray-300">
              설명 (선택사항)
            </Label>
            <Input
              id="caption"
              type="text"
              placeholder="사진에 대한 설명을 입력하세요"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              className="bg-white/[0.05] border-white/10 text-white placeholder:text-gray-500"
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <Button
              onClick={handleCancel}
              variant="outline"
              className="flex-1 border-white/10 text-white hover:bg-white/10"
            >
              취소
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={!file || mutation.isPending}
              className="flex-1 bg-purple-600 hover:bg-purple-700"
            >
              {mutation.isPending ? '업로드 중...' : '업로드'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
