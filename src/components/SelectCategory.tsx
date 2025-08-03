import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { useCategories } from "@/features/categories/hook/useListCategory";
import { SelectPortal } from "@radix-ui/react-select";
import { Controller } from "react-hook-form";

interface Props {
  control: any;
  name: string;
}

export function CategorySelect({ control, name }: Props) {
  const dataCategory = useCategories({});

  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <Select value={field.value} onValueChange={field.onChange}>
          <SelectTrigger className="w-full h-12">
            <SelectValue placeholder="Select category" />
          </SelectTrigger>

          <SelectPortal>
            <SelectContent className="z-[999999]">
              {dataCategory.data?.data.map((item, index) => (
                <SelectItem key={index} value={item.id || "-"}>
                  {item.name}
                </SelectItem>
              ))}
            </SelectContent>
          </SelectPortal>
        </Select>
      )}
    />
  );
}
