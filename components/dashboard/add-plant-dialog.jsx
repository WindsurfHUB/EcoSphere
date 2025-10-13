"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function AddPlantDialog({ onPlantAdded }) {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.target);
    const plantData = {
      name: formData.get("name"),
      image_url: formData.get("image_url"),
      light: formData.get("light"),
      water_needs: formData.get("water_needs"),
      temp_min: parseInt(formData.get("temp_min")),
      temp_max: parseInt(formData.get("temp_max")),
      humidity_min: parseInt(formData.get("humidity_min")),
      humidity_max: parseInt(formData.get("humidity_max")),
      nutrients: JSON.stringify([formData.get("nutrients")].filter(Boolean)),
      funFact: formData.get("funFact"),
      growingTip: formData.get("growingTip"),
      seasons: JSON.stringify([formData.get("season")].filter(Boolean)),
    };

    try {
      const res = await fetch("/api/plants", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(plantData),
      });

      if (!res.ok) throw new Error("Failed to add plant");

      toast({
        title: "เพิ่มพืชสำเร็จ",
        description: `เพิ่ม ${plantData.name} เข้าสู่ฐานข้อมูลแล้ว`,
      });

      setOpen(false);
      if (onPlantAdded) onPlantAdded();
    } catch (error) {
      console.error("Failed to add plant:", error);
      toast({
        title: "เกิดข้อผิดพลาด",
        description: "ไม่สามารถเพิ่มพืชได้ กรุณาลองใหม่อีกครั้ง",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="icon" className="h-8 w-8">
          <Plus className="h-5 w-5" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>เพิ่มพืชใหม่</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid w-full gap-2">
            <Label htmlFor="name">ชื่อพืช</Label>
            <Input id="name" name="name" required />
          </div>
          <div className="grid w-full gap-2">
            <Label htmlFor="image_url">URL รูปภาพ</Label>
            <Input
              id="image_url"
              name="image_url"
              type="url"
              placeholder="https://"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="light">ความต้องการแสง</Label>
              <Input id="light" name="light" placeholder="สูง" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="water_needs">ความต้องการน้ำ</Label>
              <Input
                id="water_needs"
                name="water_needs"
                placeholder="ปานกลาง"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="temp_min">อุณหภูมิต่ำสุด (°C)</Label>
              <Input id="temp_min" name="temp_min" type="number" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="temp_max">อุณหภูมิสูงสุด (°C)</Label>
              <Input id="temp_max" name="temp_max" type="number" required />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="humidity_min">ความชื้นต่ำสุด (%)</Label>
              <Input
                id="humidity_min"
                name="humidity_min"
                type="number"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="humidity_max">ความชื้นสูงสุด (%)</Label>
              <Input
                id="humidity_max"
                name="humidity_max"
                type="number"
                required
              />
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="nutrients">สารอาหาร</Label>
            <Input id="nutrients" name="nutrients" placeholder="วิตามิน C" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="season">ฤดูที่เหมาะสม</Label>
            <Input id="season" name="season" placeholder="hot, rainy, cool" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="funFact">ข้อมูลน่าสนใจ</Label>
            <Input id="funFact" name="funFact" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="growingTip">เคล็ดลับการปลูก</Label>
            <Input id="growingTip" name="growingTip" />
          </div>
          <Button type="submit" disabled={loading}>
            {loading ? "กำลังเพิ่ม..." : "เพิ่มพืช"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
