import MaintenanceSetupForm from "@/components/forms/maintenance-setup-form";

export function HomePage() {
    return (
        <>
            <div className="p-6">
                <MaintenanceSetupForm action="add" />
            </div>
        </>
    );
}