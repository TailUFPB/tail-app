import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Heading, Text } from "@/components/ui/typography";
import { Plus } from "lucide-react";

const colors = [
  "background",
  "surface",
  "surface-hover",
  "foreground",
  "muted-foreground",
  "border",
  "border-strong",
  "primary",
  "success",
  "warning",
  "destructive",
];

export default function DesignSystem() {
  if (process.env.NODE_ENV !== "development") notFound();
  return (
    <main lang="pt-BR" className="site-container space-y-16 py-12">
      <header>
        <Text variant="eyebrow" className="text-primary">
          TAIL / Desenvolvimento
        </Text>
        <Heading as="h1" className="mt-3">
          Design System
        </Heading>
        <Text variant="muted" className="mt-3">
          Use Tab para conferir o foco e interaja com os controles para testar
          os estados.
        </Text>
      </header>
      <section className="space-y-6">
        <Heading as="h2">Cores</Heading>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {colors.map((name) => (
            <div key={name}>
              <div
                className="mb-2 h-16 rounded-md border"
                style={{ backgroundColor: "rgb(var(--" + name + "))" }}
              />
              <code className="type-small break-words">{name}</code>
            </div>
          ))}
        </div>
      </section>
      <section className="space-y-4">
        <Heading as="h2">Raios e espaçamentos</Heading>
        <div className="flex flex-wrap gap-4">
          {[
            "rounded-none",
            "rounded-sm",
            "rounded-md",
            "rounded-lg",
            "rounded-xl",
            "rounded-full",
          ].map((radius) => (
            <div
              key={radius}
              className={
                "grid h-20 w-32 place-items-center border border-strong bg-surface type-caption " +
                radius
              }
            >
              {radius}
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-end gap-6">
          {[
            "w-1",
            "w-2",
            "w-3",
            "w-4",
            "w-6",
            "w-8",
            "w-12",
            "w-16",
            "w-24",
          ].map((width) => (
            <div key={width} className="type-caption">
              <div className={"mb-2 h-3 bg-primary " + width} />
              {width}
            </div>
          ))}
        </div>
      </section>
      <section className="space-y-4">
        <Heading as="h2">Tipografia</Heading>
        {(["display", "h1", "h2", "h3", "h4", "h5", "h6"] as const).map(
          (variant) => (
            <Heading key={variant} as="h3" variant={variant}>
              {variant} · Tecnologia e pesquisa
            </Heading>
          ),
        )}
        {(
          [
            "large",
            "body",
            "small",
            "subtext",
            "muted",
            "caption",
            "helper",
            "error",
            "eyebrow",
            "label",
          ] as const
        ).map((variant) => (
          <Text key={variant} variant={variant}>
            {variant} · Conheça os projetos da liga.
          </Text>
        ))}
        <a className="type-link inline-block" href="#controles">
          Ir para os controles
        </a>
      </section>
      <section className="space-y-6" id="controles">
        <Heading as="h2">Controles</Heading>
        <div className="flex flex-wrap items-center gap-3">
          {(
            [
              "default",
              "outline",
              "secondary",
              "ghost",
              "link",
              "destructive",
            ] as const
          ).map((variant) => (
            <Button key={variant} variant={variant}>
              {variant}
            </Button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {(["sm", "default", "lg"] as const).map((size) => (
            <Button key={size} size={size}>
              {size}
            </Button>
          ))}
          <Button size="icon" aria-label="Adicionar">
            <Plus size={20} />
          </Button>
          <Button variant="outline" aria-pressed>
            Selecionado
          </Button>
          <Button disabled>Desabilitado</Button>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="name">Nome</Label>
            <Input
              id="name"
              placeholder="Nome do projeto"
              aria-describedby="help"
            />
            <Text id="help" variant="helper">
              Use o nome completo.
            </Text>
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">E-mail</Label>
            <Input
              id="email"
              type="email"
              defaultValue="tail@"
              aria-invalid
              aria-describedby="invalid"
            />
            <Text variant="error" id="invalid">
              Informe um e-mail válido.
            </Text>
          </div>
          <div className="space-y-2">
            <Label htmlFor="summary">Resumo</Label>
            <Textarea id="summary" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="category">Categoria</Label>
            <Select defaultValue="projects">
              <SelectTrigger id="category">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="projects">Projetos</SelectItem>
                <SelectItem value="research">Pesquisa</SelectItem>
              </SelectContent>
            </Select>
            <div className="flex items-center gap-3 pt-3">
              <Switch id="demo" />
              <Label htmlFor="demo">Exibir detalhes</Label>
            </div>
          </div>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">Abrir diálogo</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogTitle>Detalhes</DialogTitle>
            <DialogDescription>
              Pressione Esc para fechar e retornar ao botão.
            </DialogDescription>
          </DialogContent>
        </Dialog>
      </section>
      <section className="space-y-6">
        <Heading as="h2">Cards e estados</Heading>
        <div className="flex flex-wrap gap-3">
          {(
            [
              "default",
              "secondary",
              "outline",
              "success",
              "warning",
              "destructive",
            ] as const
          ).map((variant) => (
            <Badge key={variant} variant={variant}>
              {variant}
            </Badge>
          ))}
        </div>
        <div className="grid gap-6 sm:grid-cols-3">
          {(["default", "flat", "interactive"] as const).map((variant) => (
            <Card key={variant} variant={variant} className="p-6">
              <CardTitle>{variant}</CardTitle>
            </Card>
          ))}
        </div>
        <div
          className="scroll-fade flex gap-6 overflow-x-auto"
          data-more-end="true"
          tabIndex={0}
          role="group"
          aria-label="Rolagem horizontal"
        >
          {["Um", "Dois", "Três", "Quatro", "Cinco", "Seis"].map((name) => (
            <Card key={name} className="w-64 shrink-0 p-6">
              <CardTitle>{name}</CardTitle>
            </Card>
          ))}
        </div>
        <Tabs defaultValue="loading">
          <TabsList>
            <TabsTrigger value="loading">Carregando</TabsTrigger>
            <TabsTrigger value="empty">Vazio</TabsTrigger>
            <TabsTrigger value="error">Erro</TabsTrigger>
          </TabsList>
          <TabsContent value="loading" className="space-y-4">
            <Skeleton variant="circle" />
            <Skeleton variant="text" />
            <Skeleton />
          </TabsContent>
          <TabsContent value="empty">
            <EmptyState
              title="Nenhum resultado"
              description="Experimente outro filtro."
            />
          </TabsContent>
          <TabsContent value="error">
            <EmptyState variant="error" title="Falha ao carregar" />
          </TabsContent>
        </Tabs>
      </section>
    </main>
  );
}
