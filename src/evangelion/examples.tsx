import { createContext, useContext, useState } from "react";
import { Accordion, AccordionHeader, AccordionItem, AccordionPanel, AccordionTrigger } from "@ui-sdk/react/accordion";
import { AlertDialog, AlertDialogBackdrop, AlertDialogClose, AlertDialogContent, AlertDialogDescription, AlertDialogTitle, AlertDialogTrigger } from "@ui-sdk/react/alert-dialog";
import { EvaAlertFlash } from "./upstream/alert-flash";
import { EvaAreaChart } from "./upstream/area-chart";
import { EvaBarChart } from "./upstream/bar-chart";
import { Button } from "@ui-sdk/react/button";
import { Checkbox, CheckboxGroup, CheckboxIndicator } from "@ui-sdk/react/checkbox";
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@ui-sdk/react/collapsible";
import { EvaConnectors, connectorsPreset } from "./upstream/connectors";
import { EvaCountdownDigits } from "./upstream/seven-seg";
import { Dialog, DialogBackdrop, DialogClose, DialogContent, DialogTitle, DialogTrigger } from "@ui-sdk/react/dialog";
import { EvaEmergencyHex } from "./upstream/emergency-hex";
import { EvaEmergencyTrigger } from "./upstream/emergency";
import { EvaFlow } from "./upstream/flow";
import { EvaHexField } from "./upstream/hex-field";
import { Input, InputClear, InputGroup } from "@ui-sdk/react/input";
import { EvaLevelBars } from "./upstream/level-bars";
import { EvaLineChart } from "./upstream/line-chart";
import { EvaMeter } from "./upstream/meter";
import { EvaOffsetStrips } from "./upstream/sync/offset-strips";
import { EvaPhasePlot } from "./upstream/sync/phase-plot";
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "@ui-sdk/react/popover";
import { EvaProgress } from "./upstream/progress";
import { Radio, RadioGroup, RadioIndicator } from "@ui-sdk/react/radio";
import { EvaScope } from "./upstream/sync/scope";
import { SegmentedControl, SegmentedControlItem } from "@ui-sdk/react/segmented-control";
import { Select, SelectContent, SelectItem, SelectItemText, SelectList, SelectTrigger, SelectValue } from "@ui-sdk/react/select";
import { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack } from "@ui-sdk/react/slider";
import { EvaStatTile } from "./upstream/sync/stat-tile";
import { EvaStatusPlate } from "./upstream/sync/status-plate";
import { Switch, SwitchThumb } from "@ui-sdk/react/switch";
import { EvaSystemMap } from "./upstream/system-map";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@ui-sdk/react/tabs";
import { Toggle, ToggleGroup } from "@ui-sdk/react/toggle";
import { Tooltip, TooltipContent, TooltipTrigger } from "@ui-sdk/react/tooltip";
import { EvaTopoMap } from "./upstream/topo-map";
import { EvaWaveform } from "./upstream/waveform";

export const CatalogFX = createContext(false);

const rows = [
  { day: "Mon", external: 5, internal: 2 },
  { day: "Tue", external: 8, internal: 4 },
  { day: "Wed", external: 11, internal: 7 },
  { day: "Thu", external: 7, internal: 6 },
];

const channels = [
  { id: "a", label: "Feed A", phase: 4, target: 12 },
  { id: "b", label: "Feed B", phase: 10, target: 25 },
];

function AccordionDemo() {
  return (<Accordion defaultValue={["item-1"]} className="eu-accordion">
    <AccordionItem value="item-1" className="eu-acc-item">
      <AccordionHeader className="eu-acc-header">
        <AccordionTrigger className="eu-acc-trigger">Title</AccordionTrigger>
      </AccordionHeader>
      <AccordionPanel className="eu-acc-panel">Content</AccordionPanel>
    </AccordionItem>
  </Accordion>);
}

function AlertDialogDemo() {
  return (<AlertDialog>
    <AlertDialogTrigger className="eu-btn" data-variant="emergency">
      Pause feed
    </AlertDialogTrigger>
    <AlertDialogBackdrop className="eu-dialog-backdrop" />
    <AlertDialogContent className="eu-dialog" data-variant="emergency">
      <AlertDialogTitle>Confirm action?</AlertDialogTitle>
      <AlertDialogDescription>This is a sample alert.</AlertDialogDescription>
      <AlertDialogClose className="eu-btn">ABORT</AlertDialogClose>
    </AlertDialogContent>
  </AlertDialog>);
}

function AlertFlashDemo() {
  const [tripped, setTripped] = useState(false);
  return <><button type="button" className="eu-btn" onClick={() => setTripped(true)}>Preview alarm</button><EvaAlertFlash contained variant="danger" word="STALE FEED" open={tripped} duration={1200} onDone={() => setTripped(false)} align="center" /></>;
}

function AlertDemo() {
  return (<div className="eu-alert" data-variant="warning" role="alert">
    <div className="eu-alert-rail" aria-hidden />
    <div className="eu-alert-body">
      <div className="eu-alert-head">
        <span className="eu-alert-jp">警戒態勢</span>
        <span className="eu-alert-title">PATTERN BLUE DETECTED</span>
      </div>
      <p className="eu-alert-desc">Airborne target approaching Sector 07.</p>
    </div>
  </div>);
}

function AreaChartDemo() {
  return <EvaAreaChart data={rows} xKey="day" series={[{ key: "external", label: "External", tone: "blue" }, { key: "internal", label: "Internal", tone: "amber" }]} stacked axes legend />;
}

function BadgeDemo() {
  return (<span className="eu-badge" data-variant="blue">PATTERN: BLUE</span>);
}

function BarChartDemo() {
  return <EvaBarChart data={rows} xKey="day" series={[{ key: "external", label: "Reports", tone: "mint" }]} />;
}

function ButtonDemo() {
  return (<Button className="eu-btn" data-variant="primary">
    EXECUTE DIRECTIVE
  </Button>);
}

function CardDemo() {
  return (<article className="eu-monolith-card">
    <div className="eu-mono-top">COUNCIL // 01</div>
    <div className="eu-mono-num">01</div>
    <div className="eu-mono-label">SOUND ONLY</div>
  </article>);
}

function CheckboxDemo() {
  const [checked, setChecked] = useState<string[]>(["link"]);
  return (<CheckboxGroup value={checked} onValueChange={setChecked} className="eu-check-group">
    <label className="eu-check-row">
      <Checkbox value="link" className="eu-check-box">
        <CheckboxIndicator className="eu-check-ind">■</CheckboxIndicator>
      </Checkbox>
      <span className="eu-check-label">Feed available</span>
    </label>
  </CheckboxGroup>);
}

function CollapsibleDemo() {
  return (<Collapsible defaultOpen className="eu-collapsible">
    <CollapsibleTrigger className="eu-btn">TOGGLE</CollapsibleTrigger>
    <CollapsiblePanel className="eu-coll-panel">Details</CollapsiblePanel>
  </Collapsible>);
}

function ConnectorsDemo() {
  const [seated, setSeated] = useState(() => connectorsPreset("critical"))
  const sweep = 0;
  return (<EvaConnectors
    value={seated}
    onValueChange={setSeated}
    sweepKey={sweep}
  />);
}

function CountdownDemo() {
  return (<div className="eu-countdown-chassis" data-power="internal">
    <EvaCountdownDigits mins="4" secs="54" centis="08" className="eu-cd-svg" />
  </div>);
}

function DialogDemo() {
  return (<Dialog>
    <DialogTrigger className="eu-btn" data-variant="primary">OPEN</DialogTrigger>
    <DialogBackdrop className="eu-dialog-backdrop" />
    <DialogContent className="eu-dialog">
      <DialogTitle className="eu-dialog-title">Configuration</DialogTitle>
      <DialogClose className="eu-btn">CLOSE</DialogClose>
    </DialogContent>
  </Dialog>);
}

function EmergencyHexDemo() {
  return (<EvaEmergencyHex word="EMERGENCY" size={160} />);
}

function EmergencyDemo() {
  return <EvaEmergencyTrigger className="eu-btn" data-variant="emergency" />;
}

function FlowDemo() {
  return <EvaFlow height={320} graph={{ nodes: [{ id: "source", type: "stack", position: { x: 0, y: 0 }, name: "Feed", cells: [{ id: "pull", label: "Pull" }] }, { id: "target", type: "stack", position: { x: 205, y: 40 }, name: "Site", cells: [{ id: "publish", label: "Publish" }] }], links: [{ id: "pipeline", from: "source.pull", to: "target.publish", weight: 2 }] }} />;
}

function HexFieldDemo() {
  return (<EvaHexField mode="operation" intensity={74} title="SHIELD HOLDING" />);
}

function InputDemo() {
  const [val, setVal] = useState("Station A");
  return (<InputGroup className="eu-input-group">
    <Input aria-label="Station name" value={val} onValueChange={setVal} className="eu-input" />
    <InputClear className="eu-input-clear">CLR</InputClear>
  </InputGroup>);
}

function LevelBarsDemo() {
  return (<EvaLevelBars
    threshold={55}
    columns={[
      { key: "a", label: "A", value: 86 },
      { key: "b", label: "B", value: 34 },
    ]}
  />);
}

function LineChartDemo() {
  return <EvaLineChart data={rows} xKey="day" series={[{ key: "external", label: "Backlog", tone: "amber" }]} curve="linear" max={12} ticks={6} limit={10.5} />;
}

function MeterDemo() {
  return (<EvaMeter value={64} low={60} high={85} optimum={20} label="CPU LOAD" showValue />);
}

function OffsetStripsDemo() {
  const effects = useContext(CatalogFX);
  return <EvaOffsetStrips paused={!effects} channels={channels} scenario="drifting" threshold={30} history={12} />;
}

function PhasePlotDemo() {
  const effects = useContext(CatalogFX);
  return <EvaPhasePlot paused={!effects} channels={channels} scenario="drifting" threshold={30} />;
}

function PopoverDemo() {
  return (<Popover>
    <PopoverTrigger className="eu-btn">INSPECT</PopoverTrigger>
    <PopoverContent className="eu-popover" sideOffset={8}>
      <PopoverTitle className="eu-pop-title">K4-05</PopoverTitle>
    </PopoverContent>
  </Popover>);
}

function ProgressDemo() {
  return (<EvaProgress value={62} label="UPLOAD" showValue />);
}

function RadioDemo() {
  const [mode, setMode] = useState("internal");
  return (<RadioGroup value={mode} onValueChange={setMode} className="eu-radio-group">
    <label className="eu-radio-row">
      <Radio value="internal" className="eu-radio-btn">
        <RadioIndicator className="eu-radio-dot" />
      </Radio>
      <span className="eu-check-label">Internal Battery</span>
    </label>
  </RadioGroup>);
}

function ScopeDemo() {
  const effects = useContext(CatalogFX);
  return <EvaScope paused={!effects} channels={channels} scenario="drifting" threshold={30} />;
}

function SegmentedControlDemo() {
  const [state, setState] = useState("standby");
  return (<SegmentedControl value={state} onValueChange={setState} className="eu-seg">
    <SegmentedControlItem value="standby" className="eu-seg-item">STANDBY</SegmentedControlItem>
    <SegmentedControlItem value="critical" className="eu-seg-item" data-tone="alert">CRITICAL</SegmentedControlItem>
  </SegmentedControl>);
}

function SelectDemo() {
  const [unit, setUnit] = useState("kestrel-04");
  const label = unit === "kestrel-04" ? "Station A" : "Station B";
  return (<Select value={unit} onValueChange={setUnit}>
    <SelectTrigger className="eu-select-trigger">
      <SelectValue>{label}</SelectValue>
    </SelectTrigger>
    <SelectContent className="eu-select-content">
      <SelectList className="eu-select-list">
        <SelectItem value="kestrel-04" className="eu-select-item">
          <SelectItemText>Station A</SelectItemText>
        </SelectItem>
      <SelectItem value="station-b" className="eu-select-item"><SelectItemText>Station B</SelectItemText></SelectItem></SelectList>
    </SelectContent>
  </Select>);
}

function SliderDemo() {
  const [val, setVal] = useState(60);
  return (<Slider value={val} min={0} max={100} onValueChange={(value) => { if (typeof value === "number") setVal(value); }} className="eu-slider">
    <SliderControl className="eu-slider-ctrl">
      <SliderTrack className="eu-slider-track">
        <SliderIndicator className="eu-slider-fill" />
        <SliderThumb aria-label="Threshold" className="eu-slider-thumb" />
      </SliderTrack>
    </SliderControl>
  </Slider>);
}

function StatTileDemo() {
  return (<EvaStatTile label="P99 LATENCY" value="482" unit="ms" caption="BUDGET 400 ms" tone="warn" />);
}

function StatusPlateDemo() {
  return (<EvaStatusPlate tone="warn" label="LAGGING" />);
}

function SwitchDemo() {
  const [on, setOn] = useState(false);
  return (<Switch checked={on} onCheckedChange={setOn} className="eu-switch">
    <SwitchThumb className="eu-switch-thumb" />
  </Switch>);
}

function SystemMapDemo() {
  return <EvaSystemMap center="hub" nodes={[{ id: "hub", label: "Hub" }, { id: "news", label: "News", status: "ok" }, { id: "blog", label: "Writing", status: "idle" }]} links={[{ from: "hub", to: "news" }, { from: "hub", to: "blog" }]} />;
}

function TableDemo() {
  return (<div className="eu-table-wrap">
    <table className="eu-table">
      <thead>
        <tr><th>CODE</th><th>SECTOR</th><th>STATUS</th></tr>
      </thead>
      <tbody>
        <tr>
          <td className="eu-td-mono">K4-05</td>
          <td>STERNAL BIO-CORE</td>
          <td><span className="eu-badge" data-variant="emergency">CRITICAL</span></td>
        </tr>
      </tbody>
    </table>
  </div>);
}

function TabsDemo() {
  return (<Tabs defaultValue="tab-1" className="eu-tabs">
    <TabsList className="eu-tablist">
      <TabsTab value="tab-1" className="eu-tab">01 FEED</TabsTab>
    </TabsList>
    <TabsPanel value="tab-1" className="eu-tabpanel">Panel</TabsPanel>
  </Tabs>);
}

function ToastDemo() {
  return (<div className="eu-toast" data-variant="emergency" role="status">
    <span className="eu-toast-jp">非常事態</span>
    <span className="eu-toast-msg">SYNC EXCEEDS 400%</span>
  </div>);
}

function ToggleGroupDemo() {
  const [channels, setChannels] = useState<string[]>(["01"]);
  return (<ToggleGroup multiple value={channels} onValueChange={setChannels} className="eu-toggle-group">
    <Toggle value="01" className="eu-toggle">01 AMYGDALA</Toggle>
    <Toggle value="05" className="eu-toggle">05 A10 SYNAPSE</Toggle>
  </ToggleGroup>);
}

function TooltipDemo() {
  return (<Tooltip>
    <TooltipTrigger className="eu-btn">A.T. FIELD</TooltipTrigger>
    <TooltipContent className="eu-tooltip" sideOffset={8}>
      Octagonal phase barrier.
    </TooltipContent>
  </Tooltip>);
}

function TopoMapDemo() {
  return <EvaTopoMap surface={{ type: "custom", data: [[0, 40, 5], [35, 120, 45], [20, 62, 15]], range: [0, 150] }} step={20} unit="ms" />;
}

function WaveformDemo() {
  return <div style={{ height: 210 }}><EvaWaveform phase={12} /></div>;
}

export const examples = [
  ["accordion", AccordionDemo],
  ["alert-dialog", AlertDialogDemo],
  ["alert-flash", AlertFlashDemo],
  ["alert", AlertDemo],
  ["area-chart", AreaChartDemo],
  ["badge", BadgeDemo],
  ["bar-chart", BarChartDemo],
  ["button", ButtonDemo],
  ["card", CardDemo],
  ["checkbox", CheckboxDemo],
  ["collapsible", CollapsibleDemo],
  ["connectors", ConnectorsDemo],
  ["countdown", CountdownDemo],
  ["dialog", DialogDemo],
  ["emergency-hex", EmergencyHexDemo],
  ["emergency", EmergencyDemo],
  ["flow", FlowDemo],
  ["hex-field", HexFieldDemo],
  ["input", InputDemo],
  ["level-bars", LevelBarsDemo],
  ["line-chart", LineChartDemo],
  ["meter", MeterDemo],
  ["offset-strips", OffsetStripsDemo],
  ["phase-plot", PhasePlotDemo],
  ["popover", PopoverDemo],
  ["progress", ProgressDemo],
  ["radio", RadioDemo],
  ["scope", ScopeDemo],
  ["segmented-control", SegmentedControlDemo],
  ["select", SelectDemo],
  ["slider", SliderDemo],
  ["stat-tile", StatTileDemo],
  ["status-plate", StatusPlateDemo],
  ["switch", SwitchDemo],
  ["system-map", SystemMapDemo],
  ["table", TableDemo],
  ["tabs", TabsDemo],
  ["toast", ToastDemo],
  ["toggle-group", ToggleGroupDemo],
  ["tooltip", TooltipDemo],
  ["topo-map", TopoMapDemo],
  ["waveform", WaveformDemo],
] as const;
