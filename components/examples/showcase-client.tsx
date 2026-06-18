'use client'

import { useState } from 'react'
import { AlertCircle, MoreHorizontal, AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { toast } from 'sonner'

export function ShowcaseClient() {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [sheetOpen, setSheetOpen] = useState(false)
  const [alertDialogOpen, setAlertDialogOpen] = useState(false)
  const [selectedTab, setSelectedTab] = useState('react')

  return (
    <div className="space-y-8">
      {/* 섹션 1: Buttons & Badges */}
      <Card>
        <CardHeader>
          <CardTitle>Buttons & Badges</CardTitle>
          <CardDescription>버튼과 배지 컴포넌트</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h4 className="font-semibold mb-3">버튼 Variants</h4>
            <div className="flex flex-wrap gap-2">
              <Button>Default</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Destructive</Button>
              <Button variant="link">Link</Button>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-3">버튼 Sizes</h4>
            <div className="flex flex-wrap gap-2 items-center">
              <Button size="sm">Small</Button>
              <Button size="default">Default</Button>
              <Button size="lg">Large</Button>
              <Button size="icon">📎</Button>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Badges</h4>
            <div className="flex flex-wrap gap-2">
              <Badge>Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="destructive">Destructive</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 섹션 2: Feedback & Alerts */}
      <Card>
        <CardHeader>
          <CardTitle>Feedback & Alerts</CardTitle>
          <CardDescription>알림 및 피드백 컴포넌트</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Heads up!</AlertTitle>
            <AlertDescription>
              이것은 기본 Alert 컴포넌트입니다.
            </AlertDescription>
          </Alert>

          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>
              이것은 destructive 스타일의 Alert입니다.
            </AlertDescription>
          </Alert>

          <div>
            <h4 className="font-semibold mb-3">Toast 예시</h4>
            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                onClick={() => toast.success('성공적으로 저장되었습니다!')}
              >
                Success Toast
              </Button>
              <Button
                variant="outline"
                onClick={() => toast.error('오류가 발생했습니다!')}
              >
                Error Toast
              </Button>
              <Button
                variant="outline"
                onClick={() => toast.info('정보 알림입니다.')}
              >
                Info Toast
              </Button>
              <Button
                variant="outline"
                onClick={() => toast.warning('주의가 필요합니다!')}
              >
                Warning Toast
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 섹션 3: Data Display */}
      <Card>
        <CardHeader>
          <CardTitle>Data Display</CardTitle>
          <CardDescription>데이터 표현 컴포넌트</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h4 className="font-semibold mb-3">Card 예시</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="border">
                <CardHeader>
                  <CardTitle className="text-lg">Card 1</CardTitle>
                  <CardDescription>이것은 Card 컴포넌트입니다</CardDescription>
                </CardHeader>
                <CardContent>
                  카드의 콘텐츠가 들어갑니다.
                </CardContent>
              </Card>
              <Card className="border">
                <CardHeader>
                  <CardTitle className="text-lg">Card 2</CardTitle>
                  <CardDescription>데이터를 표시할 수 있습니다</CardDescription>
                </CardHeader>
                <CardContent>
                  다양한 정보를 깔끔하게 표현합니다.
                </CardContent>
              </Card>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Avatar</h4>
            <div className="flex gap-4">
              <div className="text-center">
                <Avatar>
                  <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                  <AvatarFallback>SC</AvatarFallback>
                </Avatar>
                <p className="text-sm mt-2">이미지 포함</p>
              </div>
              <div className="text-center">
                <Avatar>
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                <p className="text-sm mt-2">Fallback</p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Separator</h4>
            <div className="space-y-2">
              <p className="text-sm">수평선 Separator:</p>
              <Separator />
              <p className="text-sm">위와 아래 콘텐츠 분리</p>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Skeleton (로딩 상태)</h4>
            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-4/6" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 섹션 4: Form Controls */}
      <Card>
        <CardHeader>
          <CardTitle>Form Controls</CardTitle>
          <CardDescription>폼 입력 컴포넌트</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="input-text">텍스트 입력</Label>
            <Input id="input-text" placeholder="여기에 텍스트를 입력하세요" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="input-password">비밀번호 입력</Label>
            <Input id="input-password" type="password" placeholder="비밀번호를 입력하세요" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="input-disabled">비활성 입력</Label>
            <Input id="input-disabled" placeholder="비활성 상태" disabled />
          </div>

          <div className="space-y-2">
            <Label htmlFor="textarea">Textarea</Label>
            <Textarea id="textarea" placeholder="여러 줄의 텍스트를 입력할 수 있습니다" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="select">Select</Label>
            <Select>
              <SelectTrigger id="select">
                <SelectValue placeholder="옵션을 선택하세요" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="option1">옵션 1</SelectItem>
                <SelectItem value="option2">옵션 2</SelectItem>
                <SelectItem value="option3">옵션 3</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* 섹션 5: Navigation & Overlay */}
      <Card>
        <CardHeader>
          <CardTitle>Navigation & Overlay</CardTitle>
          <CardDescription>네비게이션 및 오버레이 컴포넌트</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h4 className="font-semibold mb-3">Tabs</h4>
            <Tabs value={selectedTab} onValueChange={setSelectedTab}>
              <TabsList>
                <TabsTrigger value="react">React</TabsTrigger>
                <TabsTrigger value="vue">Vue</TabsTrigger>
                <TabsTrigger value="svelte">Svelte</TabsTrigger>
              </TabsList>
              <TabsContent value="react" className="mt-4">
                <p>React는 페이스북에서 만든 JavaScript 라이브러리입니다.</p>
              </TabsContent>
              <TabsContent value="vue" className="mt-4">
                <p>Vue는 프로그레시브 JavaScript 프레임워크입니다.</p>
              </TabsContent>
              <TabsContent value="svelte" className="mt-4">
                <p>Svelte는 자유로운 프레임워크입니다.</p>
              </TabsContent>
            </Tabs>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Tooltip</h4>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline">호버해보세요</Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>이것은 Tooltip입니다!</p>
              </TooltipContent>
            </Tooltip>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Dropdown Menu</h4>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>메뉴</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>프로필</DropdownMenuItem>
                <DropdownMenuItem>설정</DropdownMenuItem>
                <DropdownMenuItem>도움말</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Dialog</h4>
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="outline">Dialog 열기</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Dialog 예시</DialogTitle>
                  <DialogDescription>
                    이것은 Dialog 컴포넌트 예시입니다.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <p>Dialog 안에 어떤 콘텐츠든 넣을 수 있습니다.</p>
                  <Button onClick={() => setDialogOpen(false)}>닫기</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Sheet (사이드 패널)</h4>
            <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
              <SheetTrigger asChild>
                <Button variant="outline">Sheet 열기</Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Sheet 예시</SheetTitle>
                  <SheetDescription>
                    이것은 Sheet 컴포넌트 (사이드 패널)입니다.
                  </SheetDescription>
                </SheetHeader>
                <div className="space-y-4 mt-4">
                  <p>Sheet는 일반적으로 사이드바나 패널에 사용됩니다.</p>
                  <Button onClick={() => setSheetOpen(false)}>닫기</Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>

          <div>
            <h4 className="font-semibold mb-3">AlertDialog</h4>
            <AlertDialog open={alertDialogOpen} onOpenChange={setAlertDialogOpen}>
              <AlertDialogTrigger asChild>
                <Button variant="destructive">AlertDialog 열기</Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>정말 진행하시겠습니까?</AlertDialogTitle>
                  <AlertDialogDescription>
                    이 작업은 되돌릴 수 없습니다.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <div className="flex gap-2 justify-end">
                  <AlertDialogCancel>취소</AlertDialogCancel>
                  <AlertDialogAction onClick={() => {
                    toast.success('작업이 완료되었습니다!')
                    setAlertDialogOpen(false)
                  }}>
                    계속
                  </AlertDialogAction>
                </div>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
