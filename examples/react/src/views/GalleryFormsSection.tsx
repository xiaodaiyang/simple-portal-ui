import { useState } from 'react';
import {
  SpCard,
  SpCheckbox,
  SpInput,
  SpRadio,
  SpSegmented,
  SpSelect,
  SpSwitch
} from '@simple-portal-ui/react';

const TEAM_OPTIONS = ['Design', 'Engineering', 'Marketing', 'Operations'];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const PLANS = [
  { label: 'Basic', value: 'basic' },
  { label: 'Pro', value: 'pro' },
  { label: 'Enterprise', value: 'enterprise' }
];

const PERIOD_ITEMS = ['Day', 'Week', 'Month'];

export function GalleryFormsSection() {
  const [fullName, setFullName] = useState('Jessica Smith');
  const [email, setEmail] = useState('');
  const [search, setSearch] = useState('');
  const [team, setTeam] = useState('');
  const [smallTeam, setSmallTeam] = useState('');
  const [largeTeam, setLargeTeam] = useState('');
  const [checks, setChecks] = useState<boolean[]>([true, false, true]);
  const [plan, setPlan] = useState('pro');
  const [switches, setSwitches] = useState({ compact: false, notifications: true, large: true });
  const [period, setPeriod] = useState('Week');
  const [viewMode, setViewMode] = useState('List');
  const [billing, setBilling] = useState('monthly');

  const emailValid = EMAIL_PATTERN.test(email);
  const emailError = email.length > 0 && !emailValid ? 'Enter a valid email address.' : false;
  const checkedCount = checks.filter(Boolean).length;
  const allChecked = checkedCount === checks.length;
  const someChecked = checkedCount > 0 && !allChecked;

  const toggleAll = (checked: boolean) => setChecks(checks.map(() => checked));
  const toggleCheck = (index: number, checked: boolean) =>
    setChecks(checks.map((value, current) => (current === index ? checked : value)));
  const setSwitch = (key: keyof typeof switches, checked: boolean) =>
    setSwitches((previous) => ({ ...previous, [key]: checked }));

  return (
    <SpCard
      id="gallery-controls"
      className="app-section"
      title="Form controls"
      subtitle="Inputs, selects, selection controls and segmented navigation."
    >
      <div className="demo-grid">
        <div className="demo-stack">
          <div>
            <div className="demo-label">Input with hint</div>
            <SpInput
              label="Full name"
              value={fullName}
              autoComplete="off"
              onChange={(event) => setFullName(event.target.value)}
              hint="Shown on invoices and receipts."
            />
          </div>

          <div>
            <div className="demo-label">Validation states</div>
            <SpInput
              label="Work email"
              type="email"
              placeholder="name@company.com"
              value={email}
              autoComplete="off"
              onChange={(event) => setEmail(event.target.value)}
              error={emailError}
              success={emailValid}
              hint="Start typing to trigger validation."
            />
          </div>

          <div>
            <div className="demo-label">Search icon and sizes</div>
            <div className="demo-stack demo-stack--tight">
              <SpInput
                type="search"
                icon="search"
                placeholder="Search products..."
                aria-label="Search products demo"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
              <div className="demo-row">
                <SpInput size="lg" placeholder="Large" aria-label="Large input demo" />
                <SpInput size="sm" placeholder="Small" aria-label="Small input demo" />
              </div>
            </div>
          </div>

          <div>
            <div className="demo-label">Disabled</div>
            <SpInput label="Order reference" value="ORD-7841" disabled readOnly />
          </div>
        </div>

        <div className="demo-stack">
          <div>
            <div className="demo-label">Select</div>
            <SpSelect
              label="Team"
              placeholder="Choose a team"
              options={TEAM_OPTIONS}
              value={team}
              onChange={setTeam}
            />
            <p className="spui-text-muted spui-mt-2">
              Selected team:{' '}
              <span className="spui-fw-500 spui-text-heading">{team || 'None'}</span>
            </p>
          </div>

          <div>
            <div className="demo-label">Select sizes</div>
            <div className="demo-row">
              <SpSelect
                size="sm"
                placeholder="Small select"
                options={TEAM_OPTIONS}
                value={smallTeam}
                onChange={setSmallTeam}
                ariaLabel="Small select demo"
              />
              <SpSelect
                size="lg"
                placeholder="Large select"
                options={TEAM_OPTIONS}
                value={largeTeam}
                onChange={setLargeTeam}
                ariaLabel="Large select demo"
              />
            </div>
          </div>

          <div>
            <div className="demo-label">Checkbox group with indeterminate state</div>
            <div className="demo-stack demo-stack--tight">
              <SpCheckbox
                label="Select all options"
                checked={allChecked}
                indeterminate={someChecked}
                onChange={toggleAll}
              />
              <div className="demo-stack demo-stack--tight demo-indent">
                <SpCheckbox
                  label="Email notifications"
                  checked={checks[0] ?? false}
                  onChange={(checked) => toggleCheck(0, checked)}
                />
                <SpCheckbox
                  label="SMS alerts"
                  checked={checks[1] ?? false}
                  onChange={(checked) => toggleCheck(1, checked)}
                />
                <SpCheckbox
                  label="Weekly summary"
                  checked={checks[2] ?? false}
                  onChange={(checked) => toggleCheck(2, checked)}
                />
              </div>
              <SpCheckbox label="Disabled option" disabled />
            </div>
          </div>

          <div>
            <div className="demo-label">Radio group</div>
            <div className="demo-row">
              {PLANS.map((option) => (
                <SpRadio
                  key={option.value}
                  name="gallery-plan"
                  value={option.value}
                  label={option.label}
                  checked={plan === option.value}
                  onChange={(checked) => {
                    if (checked) setPlan(option.value);
                  }}
                />
              ))}
            </div>
            <p className="spui-text-muted spui-mt-2">
              Selected plan: <span className="spui-fw-500 spui-text-heading">{plan}</span>
            </p>
          </div>

          <div>
            <div className="demo-label">Switches</div>
            <div className="demo-row">
              <SpSwitch
                size="sm"
                label="Compact mode"
                checked={switches.compact}
                onChange={(checked) => setSwitch('compact', checked)}
              />
              <SpSwitch
                label="Notifications"
                checked={switches.notifications}
                onChange={(checked) => setSwitch('notifications', checked)}
              />
              <SpSwitch
                size="lg"
                label="Large switch"
                checked={switches.large}
                onChange={(checked) => setSwitch('large', checked)}
              />
              <SpSwitch label="Disabled" disabled />
            </div>
            <p className="spui-text-muted spui-mt-2">
              Notifications are{' '}
              <span className="spui-fw-500 spui-text-heading">
                {switches.notifications ? 'on' : 'off'}
              </span>
            </p>
          </div>

          <div>
            <div className="demo-label">Segmented control</div>
            <SpSegmented
              items={PERIOD_ITEMS}
              value={period}
              onChange={setPeriod}
              ariaLabel="Reporting period"
            />
            <p className="spui-text-muted spui-mt-2">
              Active period: <span className="spui-fw-500 spui-text-heading">{period}</span>
            </p>

            <div className="demo-label spui-mt-6">Segmented sizes</div>
            <div className="demo-row">
              <SpSegmented
                size="sm"
                items={['List', 'Grid']}
                value={viewMode}
                onChange={setViewMode}
                ariaLabel="Small segmented demo"
              />
              <SpSegmented
                size="lg"
                items={[
                  { label: 'Monthly', value: 'monthly' },
                  { label: 'Yearly', value: 'yearly' }
                ]}
                value={billing}
                onChange={setBilling}
                ariaLabel="Large segmented demo"
              />
            </div>
          </div>
        </div>
      </div>
    </SpCard>
  );
}
