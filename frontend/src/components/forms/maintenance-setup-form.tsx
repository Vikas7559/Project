import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { HelpCircle } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { toast } from "sonner";

export default function MaintenanceSetupForm({
    action,
}: {
    action: string;
}) {
    const [formData, setFormData] = useState({
        billFrequency: "1",
        generalMainChg: "0",
        nonOccupancyChg: "0",
        sinkFundChg: "0",
        buildingRepairChg: "0",
        buildingPaintFund: "0",
        insurance: "0",
        nonAgricultureTax: "0",
        parkingChg4wSelf: "0",
        parkingChg4wOpen: "0",
        parkingChg2wSelf: "0",
        parkingChg2wOpen: "0",
        plumbingChg: "0",
        electricalChg: "0",
        festivalFund: "0",
        gstChgYn: false,
        gstPercentage: "0",
        startDate: undefined as Date | undefined,
        endDate: undefined as Date | undefined,
    });

    const handleChange = (field: string, value: string | boolean | Date | undefined) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would typically send data to your API
        if (action === "add") { }
        if (action === "edit") { }

        toast.success("Maintenance setup saved successfully");
        console.log("Form submitted:", formData);
    };

    const FieldDescription = ({ text }: { text: string }) => (
        <Popover>
            <PopoverTrigger>
                <HelpCircle className="h-4 w-4 ml-2 text-muted-foreground hover:text-primary" />
            </PopoverTrigger>
            <PopoverContent className="w-80 text-sm">
                {text}
            </PopoverContent>
        </Popover>
    );

    return (
        <div className="">
            <Card className="bg-transparent">
                <CardHeader>
                    <CardTitle>Maintenance Setup</CardTitle>
                    <p className="text-sm text-muted-foreground">
                        Configure the maintenance charges and settings for your society
                    </p>
                </CardHeader>
                <form onSubmit={handleSubmit}>
                    <CardContent className="flex flex-col space-y-6">
                        <h3 className="text-lg font-medium mb-4">Billing Configuration</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {/* Billing Section */}
                            <div className="space-y-2">
                                <div className="flex items-center">
                                    <Label htmlFor="billFrequency">Billing Frequency</Label>
                                    <FieldDescription text="How often maintenance bills should be generated (Monthly, Quarterly, etc.)" />
                                </div>
                                <Select
                                    value={formData.billFrequency}
                                    onValueChange={(value) => handleChange("billFrequency", value)}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select frequency" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="1">Monthly (1)</SelectItem>
                                        <SelectItem value="3">Quarterly (3)</SelectItem>
                                        <SelectItem value="6">Bi-Annually (6)</SelectItem>
                                        <SelectItem value="12">Yearly (12)</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <div className="flex items-center">
                                    <Label htmlFor="startDate">Start Date</Label>
                                    <FieldDescription text="Optional: When these charges should take effect" />
                                </div>
                                <Input
                                    type="date"
                                    onChange={(event) => {
                                        const value = event.target.value;
                                        handleChange("startDate", value ? new Date(value) : undefined);
                                    }}
                                />
                            </div>

                            <div className="space-y-2">
                                <div className="flex items-center">
                                    <Label htmlFor="endDate">End Date</Label>
                                    <FieldDescription text="Optional: When these charges should no longer apply" />
                                </div>
                                <Input
                                    type="date"
                                    onChange={(event) => {
                                        const value = event.target.value;
                                        handleChange("endDate", value ? new Date(value) : undefined);
                                    }}
                                />
                            </div>

                            {/* GST Configuration */}
                            <div className="space-y-4">
                                <h3 className="text-lg font-medium">GST Configuration</h3>

                                <div className="flex gap-8">
                                    <div className="space-y-2">
                                        <div className="flex items-center">
                                            <Label>GST Applicable</Label>
                                            <FieldDescription text="Whether GST should be added to maintenance charges" />
                                        </div>
                                        <Tabs
                                            value={formData.gstChgYn ? "yes" : "no"}
                                            onValueChange={(value) => handleChange("gstChgYn", value === "yes")}
                                            className="w-full"
                                        >
                                            <TabsList className="grid grid-cols-2">
                                                <TabsTrigger value="no">No</TabsTrigger>
                                                <TabsTrigger value="yes">Yes</TabsTrigger>
                                            </TabsList>
                                        </Tabs>
                                    </div>

                                    {formData.gstChgYn && (
                                        <div className="space-y-2">
                                            <div className="flex items-center">
                                                <Label htmlFor="gstPercentage">GST Percentage</Label>
                                                <FieldDescription text="The percentage rate of GST to be applied" />
                                            </div>
                                            <div className="relative">
                                                <Input
                                                    type="number"
                                                    id="gstPercentage"
                                                    value={formData.gstPercentage}
                                                    onChange={(e) => handleChange("gstPercentage", e.target.value)}
                                                    min="0"
                                                    max="100"
                                                    step="0.01"
                                                    className="pr-10 text-right"
                                                />
                                                <span className="absolute right-3 top-1.5 text-muted-foreground">%</span>
                                            </div>
                                        </div>
                                    )}
                                </div>

                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Maintenance Charges */}
                            <div className="space-y-4 md:col-span-2">
                                <h3 className="text-lg font-medium">Maintenance Charges</h3>

                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                                    <div className="space-y-2">
                                        <div className="flex items-center">
                                            <Label htmlFor="generalMainChg">General Maintenance</Label>
                                            <FieldDescription text="Basic maintenance charge for common area upkeep" />
                                        </div>
                                        <div className="relative">
                                            <Input
                                                type="number"
                                                id="generalMainChg"
                                                value={formData.generalMainChg}
                                                onChange={(e) => handleChange("generalMainChg", e.target.value)}
                                                min="0"
                                                step="0.01"
                                                className="text-right"
                                            />
                                            <span className="absolute left-3 top-1.5 text-muted-foreground">₹</span>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex items-center">
                                            <Label htmlFor="nonOccupancyChg">Non-Occupancy Charge</Label>
                                            <FieldDescription text="Charge for flats that are not occupied by owners" />
                                        </div>
                                        <div className="relative">
                                            <Input
                                                type="number"
                                                id="nonOccupancyChg"
                                                value={formData.nonOccupancyChg}
                                                onChange={(e) => handleChange("nonOccupancyChg", e.target.value)}
                                                min="0"
                                                step="0.01"
                                                className="text-right"
                                            />
                                            <span className="absolute left-3 top-1.5 text-muted-foreground">₹</span>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex items-center">
                                            <Label htmlFor="sinkFundChg">Sinking Fund</Label>
                                            <FieldDescription text="Fund for major repairs and renovations (per sq.ft)" />
                                        </div>
                                        <div className="relative">
                                            <Input
                                                type="number"
                                                id="sinkFundChg"
                                                value={formData.sinkFundChg}
                                                onChange={(e) => handleChange("sinkFundChg", e.target.value)}
                                                min="0"
                                                step="0.01"
                                                className="text-right"
                                            />
                                            <span className="absolute left-3 top-1.5 text-muted-foreground">₹/sq.ft</span>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex items-center">
                                            <Label htmlFor="buildingRepairChg">Building Repair</Label>
                                            <FieldDescription text="Charge for routine building repairs (per sq.ft)" />
                                        </div>
                                        <div className="relative">
                                            <Input
                                                type="number"
                                                id="buildingRepairChg"
                                                value={formData.buildingRepairChg}
                                                onChange={(e) => handleChange("buildingRepairChg", e.target.value)}
                                                min="0"
                                                step="0.01"
                                                className="text-right"
                                            />
                                            <span className="absolute left-3 top-1.5 text-muted-foreground">₹/sq.ft</span>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex items-center">
                                            <Label htmlFor="buildingPaintFund">Building Paint Fund</Label>
                                            <FieldDescription text="Fund for periodic building painting" />
                                        </div>
                                        <div className="relative">
                                            <Input
                                                type="number"
                                                id="buildingPaintFund"
                                                value={formData.buildingPaintFund}
                                                onChange={(e) => handleChange("buildingPaintFund", e.target.value)}
                                                min="0"
                                                step="0.01"
                                                className="text-right"
                                            />
                                            <span className="absolute left-3 top-1.5 text-muted-foreground">₹</span>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex items-center">
                                            <Label htmlFor="insurance">Insurance</Label>
                                            <FieldDescription text="Society building insurance premium" />
                                        </div>
                                        <div className="relative">
                                            <Input
                                                type="number"
                                                id="insurance"
                                                value={formData.insurance}
                                                onChange={(e) => handleChange("insurance", e.target.value)}
                                                min="0"
                                                step="0.01"
                                                className="text-right"
                                            />
                                            <span className="absolute left-3 top-1.5 text-muted-foreground">₹</span>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex items-center">
                                            <Label htmlFor="nonAgricultureTax">Non-Agriculture Tax</Label>
                                            <FieldDescription text="Municipal tax for non-agricultural property" />
                                        </div>
                                        <div className="relative">
                                            <Input
                                                type="number"
                                                id="nonAgricultureTax"
                                                value={formData.nonAgricultureTax}
                                                onChange={(e) => handleChange("nonAgricultureTax", e.target.value)}
                                                min="0"
                                                step="0.01"
                                                className="text-right"
                                            />
                                            <span className="absolute left-3 top-1.5 text-muted-foreground">₹</span>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex items-center">
                                            <Label htmlFor="plumbingChg">Plumbing Charge</Label>
                                            <FieldDescription text="For maintenance of plumbing systems" />
                                        </div>
                                        <div className="relative">
                                            <Input
                                                type="number"
                                                id="plumbingChg"
                                                value={formData.plumbingChg}
                                                onChange={(e) => handleChange("plumbingChg", e.target.value)}
                                                min="0"
                                                step="0.01"
                                                className="text-right"
                                            />
                                            <span className="absolute left-3 top-1.5 text-muted-foreground">₹</span>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex items-center">
                                            <Label htmlFor="electricalChg">Electrical Charge</Label>
                                            <FieldDescription text="For maintenance of electrical systems" />
                                        </div>
                                        <div className="relative">
                                            <Input
                                                type="number"
                                                id="electricalChg"
                                                value={formData.electricalChg}
                                                onChange={(e) => handleChange("electricalChg", e.target.value)}
                                                min="0"
                                                step="0.01"
                                                className="text-right"
                                            />
                                            <span className="absolute left-3 top-1.5 text-muted-foreground">₹</span>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex items-center">
                                            <Label htmlFor="festivalFund">Festival Fund</Label>
                                            <FieldDescription text="For society festival celebrations" />
                                        </div>
                                        <div className="relative">
                                            <Input
                                                type="number"
                                                id="festivalFund"
                                                value={formData.festivalFund}
                                                onChange={(e) => handleChange("festivalFund", e.target.value)}
                                                min="0"
                                                step="0.01"
                                                className="text-right"
                                            />
                                            <span className="absolute left-3 top-1.5 text-muted-foreground">₹</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Parking Charges */}
                            <div className="space-y-4 md:col-span-2">
                                <h3 className="text-lg font-medium">Parking Charges</h3>

                                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                    <div className="space-y-2">
                                        <div className="flex items-center">
                                            <Label htmlFor="parkingChg4wSelf">4-Wheeler (Owned Parking)</Label>
                                            <FieldDescription text="Monthly charge for cars parked in owned parking spots" />
                                        </div>
                                        <div className="relative">
                                            <Input
                                                type="number"
                                                id="parkingChg4wSelf"
                                                value={formData.parkingChg4wSelf}
                                                onChange={(e) => handleChange("parkingChg4wSelf", e.target.value)}
                                                min="0"
                                                step="0.01"
                                                className="text-right"
                                            />
                                            <span className="absolute left-3 top-1.5 text-muted-foreground">₹</span>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex items-center">
                                            <Label htmlFor="parkingChg4wOpen">4-Wheeler (Open Parking)</Label>
                                            <FieldDescription text="Monthly charge for cars parked in open/common areas" />
                                        </div>
                                        <div className="relative">
                                            <Input
                                                type="number"
                                                id="parkingChg4wOpen"
                                                value={formData.parkingChg4wOpen}
                                                onChange={(e) => handleChange("parkingChg4wOpen", e.target.value)}
                                                min="0"
                                                step="0.01"
                                                className="text-right"
                                            />
                                            <span className="absolute left-3 top-1.5 text-muted-foreground">₹</span>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex items-center">
                                            <Label htmlFor="parkingChg2wSelf">2-Wheeler (Owned Parking)</Label>
                                            <FieldDescription text="Monthly charge for bikes parked in owned parking spots" />
                                        </div>
                                        <div className="relative">
                                            <Input
                                                type="number"
                                                id="parkingChg2wSelf"
                                                value={formData.parkingChg2wSelf}
                                                onChange={(e) => handleChange("parkingChg2wSelf", e.target.value)}
                                                min="0"
                                                step="0.01"
                                                className="text-right"
                                            />
                                            <span className="absolute left-3 top-1.5 text-muted-foreground">₹</span>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex items-center">
                                            <Label htmlFor="parkingChg2wOpen">2-Wheeler (Open Parking)</Label>
                                            <FieldDescription text="Monthly charge for bikes parked in open/common areas" />
                                        </div>
                                        <div className="relative">
                                            <Input
                                                type="number"
                                                id="parkingChg2wOpen"
                                                value={formData.parkingChg2wOpen}
                                                onChange={(e) => handleChange("parkingChg2wOpen", e.target.value)}
                                                min="0"
                                                step="0.01"
                                                className="text-right"
                                            />
                                            <span className="absolute left-3 top-1.5 text-muted-foreground">₹</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter className="flex justify-end">
                        <Button type="submit">Save Maintenance Setup</Button>
                    </CardFooter>
                </form>
            </Card>
        </div>
    );
}