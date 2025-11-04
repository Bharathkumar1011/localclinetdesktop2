import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import type { Intervention, Lead, Company, Contact, User as UserType } from "@/lib/types";

interface OutreachCompletionFormProps {
  task: Intervention & {
    lead: Lead & {
      company: Company;
      contact?: Contact;
    };
    user: UserType;
  };
  onClose: () => void;
}

export default function OutreachCompletionForm({ task, onClose }: OutreachCompletionFormProps) {
  // 🟢 Pre-fill from saved data
  const [notes, setNotes] = useState(task.notes || "");
  const [followUpDate, setFollowUpDate] = useState("");
  const [followUpTime, setFollowUpTime] = useState("");

  // 🟢 Show saved status if available, else Completed
  const [status] = useState((task as any).status || "Completed");

  // 🕓 Initialize follow-up date/time
  useEffect(() => {
    if (task.scheduledAt) {
      const date = new Date(task.scheduledAt);
      setFollowUpDate(date.toISOString().split("T")[0]);
      setFollowUpTime(date.toTimeString().slice(0, 5));
    }
  }, [task]);

  // 💾 Save handler (placeholder)
  const handleSave = () => {
    console.log("Saving outreach completion", {
      taskId: task.id,
      leadId: task.lead.id,
      activityType: task.type,
      notes,
      followUpDate,
      followUpTime,
      status,
    });
    onClose();
  };

  return (
    <div className="space-y-4">
      {/* Activity Type */}
      <div>
        <label className="block text-sm font-medium mb-1">Activity Type</label>
        <Input value={task.type || ""} disabled />
      </div>

      {/* Status (read-only) */}
      <div>
        <label className="block text-sm font-medium mb-1">Status</label>
        <Input value={status || ""} disabled />
      </div>

      {/* Notes */}
      <div>
        <label className="block text-sm font-medium mb-1">Notes</label>
        <Textarea
          placeholder="Add notes about this outreach..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
      </div>

      {/* Follow-up Date & Time */}
      <div className="flex gap-4">
        <div className="flex-1">
          <label className="block text-sm font-medium mb-1">Follow-up Date</label>
          <Input
            type="date"
            value={followUpDate}
            onChange={(e) => setFollowUpDate(e.target.value)}
          />
        </div>
        <div className="flex-1">
          <label className="block text-sm font-medium mb-1">Follow-up Time</label>
          <Input
            type="time"
            value={followUpTime}
            onChange={(e) => setFollowUpTime(e.target.value)}
          />
        </div>
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-2 pt-4">
        <Button variant="outline" onClick={onClose}>Cancel</Button>
        <Button onClick={handleSave}>Save Activity</Button>
      </div>
    </div>
  );
}
