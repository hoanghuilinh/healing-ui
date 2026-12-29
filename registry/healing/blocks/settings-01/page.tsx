import { AppShell } from "@/registry/healing/blocks/app-shell-01/components/app-shell"
import { ProfileSettings } from "@/registry/healing/blocks/settings-01/components/profile-settings"
import { BillingSettings } from "@/registry/healing/blocks/settings-01/components/billing-settings"
import { IntegrationSettings } from "@/registry/healing/blocks/settings-01/components/integration-settings"
import { NotificationSettings } from "@/registry/healing/blocks/settings-01/components/notification-settings"
import { SecuritySettings } from "@/registry/healing/blocks/settings-01/components/security-settings"
import { Tabs, TabsContent, TabsList, TabsSelect, TabsTrigger } from "@/registry/healing/ui/tabs"

// Trang cài đặt (Figma Settings page 17152:5001, type notifications và profile) trong khung app-shell-01: Page header, Tabs dọc
// pill-gray md (Profile, Notifications, Integrations, Billing, Security) cách nội dung 32; dưới 768 thành Select (TabsSelect). Tab khác: thay bằng form của sản phẩm.
const TABS = ["Profile", "Notifications", "Integrations", "Billing", "Security"]

export default function Page() {
  return (
    <AppShell
      current="#/settings"
      tab="Settings"
      page="Settings"
      description="Manage your account, notifications and connected apps."
    >
      <Tabs defaultValue="notifications" orientation="vertical" className="gap-5xl max-tablet:gap-4xl max-tablet:data-[orientation=vertical]:flex-col">
        <TabsSelect items={TABS.map((t) => ({ value: t.toLowerCase(), label: t }))} aria-label="Settings sections" />
        <TabsList type="pill-gray" size="md" aria-label="Settings sections">
          {TABS.map((t) => (
            <TabsTrigger key={t} value={t.toLowerCase()}>
              {t}
            </TabsTrigger>
          ))}
        </TabsList>
        {TABS.map((t) => (
          <TabsContent key={t} value={t.toLowerCase()} className="min-w-0 flex-1 max-tablet:print:basis-auto">
            {t === "Notifications" ? (
              <NotificationSettings />
            ) : t === "Profile" ? (
              <ProfileSettings />
            ) : t === "Billing" ? (
              <BillingSettings />
            ) : t === "Integrations" ? (
              <IntegrationSettings />
            ) : t === "Security" ? (
              <SecuritySettings />
            ) : (
              <p className="text-sm text-tertiary">{t} settings go here.</p>
            )}
          </TabsContent>
        ))}
      </Tabs>
    </AppShell>
  )
}
