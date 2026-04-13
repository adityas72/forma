import { useState } from "react";
import { DndContext, PointerSensor, closestCenter, useSensor, useSensors } from "@dnd-kit/core";
import { SortableContext, arrayMove, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { PortfolioCard } from "@forma/shared";
import { GripVertical } from "lucide-react";
import { motion } from "framer-motion";
import { SurfaceCard } from "../components/ui/SurfaceCard";

function SortablePortfolioCard({ card }: { card: PortfolioCard }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: card.id
  });

  return (
    <motion.div
      ref={setNodeRef}
      layout
      style={{
        transform: CSS.Transform.toString(transform),
        transition
      }}
      className={isDragging ? "opacity-60" : ""}
    >
      <SurfaceCard className="relative overflow-hidden border-dashed">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(244,132,95,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(244,132,95,0.08)_1px,transparent_1px)] bg-[size:22px_22px] opacity-0 transition group-hover:opacity-100" />
        <div className="relative flex items-start gap-4">
          <button
            type="button"
            className="mt-1 rounded-2xl border border-black/10 p-2 dark:border-white/10"
            {...attributes}
            {...listeners}
          >
            <GripVertical className="size-4" />
          </button>
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.3em] text-coral">{card.type}</p>
            <h3 className="font-display text-2xl">{card.title}</h3>
            <p className="max-w-xl text-sm leading-7 text-charcoal/70 dark:text-white/70">
              {card.description}
            </p>
          </div>
        </div>
      </SurfaceCard>
    </motion.div>
  );
}

export function PortfolioBuilder({ initialCards }: { initialCards: PortfolioCard[] }) {
  const [cards, setCards] = useState(initialCards);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));

  return (
    <div className="space-y-6">
      <div className="rounded-[2rem] border border-dashed border-coral/30 bg-coral/5 p-4 text-sm text-charcoal/70 dark:text-white/70">
        Drag cards to recompose your public portfolio. The subtle grid and animated layout shift are there to keep the editor feeling calm and precise.
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={(event) => {
          const { active, over } = event;
          if (!over || active.id === over.id) return;
          const oldIndex = cards.findIndex((card) => card.id === active.id);
          const newIndex = cards.findIndex((card) => card.id === over.id);
          setCards((current) => arrayMove(current, oldIndex, newIndex));
        }}
      >
        <SortableContext items={cards.map((card) => card.id)} strategy={verticalListSortingStrategy}>
          <div className="space-y-5">
            {cards.map((card) => (
              <SortablePortfolioCard key={card.id} card={card} />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
}
