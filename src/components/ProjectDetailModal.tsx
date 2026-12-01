import React, { useEffect, useState } from 'react';
import { X, CheckCircle2, SlidersHorizontal, Plus, RotateCcw, AlertTriangle, AlertCircle } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import {
  calculateSliverMetrics,
  predictStockoutRisk,
  simulatePortfolioPaths,
} from '../utils/portfolioCalculations';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  // Interactive state for Project 1: Sliver Monitoring
  const [sampleInput, setSampleInput] = useState('59.8, 60.2, 60.1, 59.9, 60.3, 59.7');
  const [targetGrain, setTargetGrain] = useState(60);
  const [newSample, setNewSample] = useState('');

  // Interactive state for Project 2: Stockout Risk
  const [currentStock, setCurrentStock] = useState(210);
  const [dailyDemand, setDailyDemand] = useState(35);
  const [leadTimeDays, setLeadTimeDays] = useState(5);
  const [demandVolatility, setDemandVolatility] = useState(20);

  // Interactive state for Project 3: Financial Mathematics
  const [initialValue, setInitialValue] = useState(10000);
  const [expectedReturnPercent, setExpectedReturnPercent] = useState(11);
  const [volatilityPercent, setVolatilityPercent] = useState(16);
  const [years, setYears] = useState(5);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const parsedWeights = sampleInput
    .split(',')
    .map((s) => parseFloat(s.trim()))
    .filter((n) => !Number.isNaN(n) && n > 0);
  const sliverMetrics = calculateSliverMetrics(parsedWeights, targetGrain);

  const stockoutResult = predictStockoutRisk({
    currentStock,
    dailyDemand,
    leadTimeDays,
    demandVolatility,
  });

  const portfolioResult = simulatePortfolioPaths({
    initialValue,
    expectedReturnPercent,
    volatilityPercent,
    years,
  });

  const handleAddSample = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseFloat(newSample);
    if (!Number.isNaN(val) && val > 0) {
      setSampleInput((prev) => (prev.trim() ? `${prev.trim()}, ${val}` : `${val}`));
      setNewSample('');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#202033]/50 backdrop-blur-sm p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl rounded-2xl bg-white border border-[#E6E2F8] shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-[#EDE8FF] bg-[#F8F7FC]">
          <div>
            <p className="text-xs font-medium text-[#7557F5]">
              {project.statusLabel} · {project.category}
            </p>
            <h3
              id="project-modal-title"
              className="mt-1 font-display text-2xl font-bold text-[#202033]"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E6E2F8] bg-white text-[#202033] hover:bg-[#EDE8FF] hover:text-[#7557F5] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7557F5]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          <p className="text-base text-[#4E4E6A] leading-relaxed">
            {project.fullDescription}
          </p>

          {project.algorithmOrMethod && (
            <div className="rounded-xl bg-[#F8F7FC] border border-[#EDE8FF] px-4 py-3 text-sm">
              <span className="font-semibold text-[#202033]">Methodology: </span>
              <span className="text-[#4E4E6A]">{project.algorithmOrMethod}</span>
            </div>
          )}

          {/* Key Features */}
          <div>
            <h4 className="text-sm font-semibold text-[#202033] mb-3">
              Key Capabilities &amp; Scope
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2 text-sm text-[#4E4E6A]"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#7557F5] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Interactive Analytical Sandbox for each Project */}
          <div className="rounded-2xl border border-[#D8D2F2] bg-[#F8F7FC] p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#7557F5]" aria-hidden="true" />
                <h4 className="font-display text-base font-bold text-[#202033]">
                  {project.id === 'sliver' && 'Interactive Sliver Quality & CV% Calculator'}
                  {project.id === 'stockout' && 'Interactive Stockout Risk Estimator'}
                  {project.id === 'financial' && 'Interactive Financial Scenario Simulator'}
                </h4>
              </div>
              {project.id === 'sliver' && (
                <button
                  type="button"
                  onClick={() => {
                    setSampleInput('59.8, 60.2, 60.1, 59.9, 60.3, 59.7');
                    setTargetGrain(60);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#7557F5] hover:underline cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              )}
            </div>

            {project.id === 'sliver' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="sliver-samples-input"
                      className="block text-xs font-medium text-[#4E4E6A] mb-1"
                    >
                      Sliver Sample Weights (comma-separated grains)
                    </label>
                    <input
                      id="sliver-samples-input"
                      type="text"
                      value={sampleInput}
                      onChange={(e) => setSampleInput(e.target.value)}
                      className="w-full rounded-lg border border-[#D8D2F2] bg-white px-3 py-2 text-sm font-mono text-[#202033] focus:outline-none focus:ring-2 focus:ring-[#7557F5]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="target-grain-input"
                      className="block text-xs font-medium text-[#4E4E6A] mb-1"
                    >
                      Target Grain
                    </label>
                    <input
                      id="target-grain-input"
                      type="number"
                      step="0.5"
                      min="1"
                      value={targetGrain}
                      onChange={(e) => setTargetGrain(Number(e.target.value) || 60)}
                      className="w-full rounded-lg border border-[#D8D2F2] bg-white px-3 py-2 text-sm font-mono text-[#202033] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#7557F5]"
                    />
                  </div>
                </div>

                <form onSubmit={handleAddSample} className="flex items-center gap-2">
                  <label htmlFor="append-sample" className="sr-only">
                    Add sample weight
                  </label>
                  <input
                    id="append-sample"
                    type="number"
                    step="0.1"
                    min="1"
                    placeholder="Add sample weight (e.g. 60.4)"
                    value={newSample}
                    onChange={(e) => setNewSample(e.target.value)}
                    className="flex-1 rounded-lg border border-[#D8D2F2] bg-white px-3 py-2 text-sm font-mono text-[#202033] focus:outline-none focus:ring-2 focus:ring-[#7557F5]"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#7557F5] px-4 py-2 text-xs font-semibold text-white hover:bg-[#6444EE] transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Add Sample</span>
                  </button>
                </form>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="rounded-xl bg-white border border-[#EDE8FF] p-3">
                    <p className="text-xs text-[#5B5B76]">Mean Weight</p>
                    <p className="mt-1 font-mono text-lg font-semibold text-[#202033] tabular-nums">
                      {sliverMetrics.averageWeight}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white border border-[#EDE8FF] p-3">
                    <p className="text-xs text-[#5B5B76]">CV%</p>
                    <p className="mt-1 font-mono text-lg font-semibold text-[#7557F5] tabular-nums">
                      {sliverMetrics.cvPercent}%
                    </p>
                  </div>
                  <div className="rounded-xl bg-white border border-[#EDE8FF] p-3">
                    <p className="text-xs text-[#5B5B76]">Grain% Dev</p>
                    <p className="mt-1 font-mono text-lg font-semibold text-[#202033] tabular-nums">
                      {sliverMetrics.grainDeviationPercent > 0 ? '+' : ''}
                      {sliverMetrics.grainDeviationPercent}%
                    </p>
                  </div>
                  <div className="rounded-xl bg-white border border-[#EDE8FF] p-3">
                    <p className="text-xs text-[#5B5B76]">Quality Status</p>
                    <p
                      className={`mt-1 inline-flex items-center gap-1.5 font-display text-base font-bold ${
                        sliverMetrics.qualityStatus === 'Optimal'
                          ? 'text-emerald-700'
                          : sliverMetrics.qualityStatus === 'Watch'
                          ? 'text-amber-700'
                          : 'text-rose-700'
                      }`}
                    >
                      {sliverMetrics.qualityStatus === 'Optimal' && (
                        <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      )}
                      {sliverMetrics.qualityStatus === 'Watch' && (
                        <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      )}
                      {sliverMetrics.qualityStatus === 'Out of Spec' && (
                        <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      )}
                      <span>{sliverMetrics.qualityStatus}</span>
                    </p>
                  </div>
                </div>
              </div>
            )}

            {project.id === 'stockout' && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label
                      htmlFor="stock-input"
                      className="block text-xs font-medium text-[#4E4E6A] mb-1"
                    >
                      Current Stock
                    </label>
                    <input
                      id="stock-input"
                      type="number"
                      min="0"
                      value={currentStock}
                      onChange={(e) => setCurrentStock(Math.max(0, Number(e.target.value)))}
                      className="w-full rounded-lg border border-[#D8D2F2] bg-white px-3 py-2 text-sm font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-[#7557F5]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="demand-input"
                      className="block text-xs font-medium text-[#4E4E6A] mb-1"
                    >
                      Daily Demand
                    </label>
                    <input
                      id="demand-input"
                      type="number"
                      min="1"
                      value={dailyDemand}
                      onChange={(e) => setDailyDemand(Math.max(1, Number(e.target.value)))}
                      className="w-full rounded-lg border border-[#D8D2F2] bg-white px-3 py-2 text-sm font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-[#7557F5]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="lead-input"
                      className="block text-xs font-medium text-[#4E4E6A] mb-1"
                    >
                      Lead Time (Days)
                    </label>
                    <input
                      id="lead-input"
                      type="number"
                      min="1"
                      value={leadTimeDays}
                      onChange={(e) => setLeadTimeDays(Math.max(1, Number(e.target.value)))}
                      className="w-full rounded-lg border border-[#D8D2F2] bg-white px-3 py-2 text-sm font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-[#7557F5]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="volatility-input"
                      className="block text-xs font-medium text-[#4E4E6A] mb-1"
                    >
                      Volatility (%)
                    </label>
                    <input
                      id="volatility-input"
                      type="number"
                      min="0"
                      max="100"
                      value={demandVolatility}
                      onChange={(e) =>
                        setDemandVolatility(Math.max(0, Math.min(100, Number(e.target.value))))
                      }
                      className="w-full rounded-lg border border-[#D8D2F2] bg-white px-3 py-2 text-sm font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-[#7557F5]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="rounded-xl bg-white border border-[#EDE8FF] p-3">
                    <p className="text-xs text-[#5B5B76]">Days of Cover</p>
                    <p className="mt-1 font-mono text-lg font-semibold text-[#202033] tabular-nums">
                      {stockoutResult.daysOfCover}d
                    </p>
                  </div>
                  <div className="rounded-xl bg-white border border-[#EDE8FF] p-3">
                    <p className="text-xs text-[#5B5B76]">Reorder Point</p>
                    <p className="mt-1 font-mono text-lg font-semibold text-[#202033] tabular-nums">
                      {stockoutResult.reorderPoint}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white border border-[#EDE8FF] p-3">
                    <p className="text-xs text-[#5B5B76]">Risk Score</p>
                    <p className="mt-1 font-mono text-lg font-semibold text-[#7557F5] tabular-nums">
                      {stockoutResult.riskProbability}%
                    </p>
                  </div>
                  <div className="rounded-xl bg-white border border-[#EDE8FF] p-3">
                    <p className="text-xs text-[#5B5B76]">Predicted Class</p>
                    <p
                      className={`mt-1 inline-flex items-center gap-1.5 font-display text-base font-bold ${
                        stockoutResult.riskLevel === 'Low'
                          ? 'text-emerald-700'
                          : stockoutResult.riskLevel === 'Moderate'
                          ? 'text-amber-700'
                          : 'text-rose-700'
                      }`}
                    >
                      {stockoutResult.riskLevel === 'Low' && (
                        <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      )}
                      {stockoutResult.riskLevel === 'Moderate' && (
                        <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      )}
                      {stockoutResult.riskLevel === 'High' && (
                        <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      )}
                      <span>{stockoutResult.riskLevel} Risk</span>
                    </p>
                  </div>
                </div>
              </div>
            )}

            {project.id === 'financial' && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label
                      htmlFor="init-val-input"
                      className="block text-xs font-medium text-[#4E4E6A] mb-1"
                    >
                      Initial Capital ($)
                    </label>
                    <input
                      id="init-val-input"
                      type="number"
                      min="100"
                      step="500"
                      value={initialValue}
                      onChange={(e) => setInitialValue(Math.max(100, Number(e.target.value)))}
                      className="w-full rounded-lg border border-[#D8D2F2] bg-white px-3 py-2 text-sm font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-[#7557F5]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="exp-ret-input"
                      className="block text-xs font-medium text-[#4E4E6A] mb-1"
                    >
                      Expected Return (%)
                    </label>
                    <input
                      id="exp-ret-input"
                      type="number"
                      min="-20"
                      max="40"
                      value={expectedReturnPercent}
                      onChange={(e) => setExpectedReturnPercent(Number(e.target.value))}
                      className="w-full rounded-lg border border-[#D8D2F2] bg-white px-3 py-2 text-sm font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-[#7557F5]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="sigma-input"
                      className="block text-xs font-medium text-[#4E4E6A] mb-1"
                    >
                      Volatility (%)
                    </label>
                    <input
                      id="sigma-input"
                      type="number"
                      min="1"
                      max="60"
                      value={volatilityPercent}
                      onChange={(e) => setVolatilityPercent(Math.max(1, Number(e.target.value)))}
                      className="w-full rounded-lg border border-[#D8D2F2] bg-white px-3 py-2 text-sm font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-[#7557F5]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="years-input"
                      className="block text-xs font-medium text-[#4E4E6A] mb-1"
                    >
                      Horizon (Years)
                    </label>
                    <input
                      id="years-input"
                      type="number"
                      min="1"
                      max="15"
                      value={years}
                      onChange={(e) =>
                        setYears(Math.max(1, Math.min(15, Number(e.target.value) || 1)))
                      }
                      className="w-full rounded-lg border border-[#D8D2F2] bg-white px-3 py-2 text-sm font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-[#7557F5]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="rounded-xl bg-white border border-[#EDE8FF] p-3">
                    <p className="text-xs text-[#5B5B76]">Projected Mean ({years}y)</p>
                    <p className="mt-1 font-mono text-lg font-semibold text-[#7557F5] tabular-nums">
                      ${portfolioResult.finalExpected.toLocaleString()}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white border border-[#EDE8FF] p-3">
                    <p className="text-xs text-[#5B5B76]">1σ Downside Bound</p>
                    <p className="mt-1 font-mono text-lg font-semibold text-[#202033] tabular-nums">
                      ${portfolioResult.finalDownside.toLocaleString()}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white border border-[#EDE8FF] p-3">
                    <p className="text-xs text-[#5B5B76]">Return-to-Risk Ratio</p>
                    <p className="mt-1 font-mono text-lg font-semibold text-[#202033] tabular-nums">
                      {portfolioResult.returnToRiskRatio}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sticky Modal Footer */}
        <div className="px-6 py-4 border-t border-[#EDE8FF] bg-[#F8F7FC] flex flex-wrap items-center justify-between gap-4 shrink-0">
          <div className="text-xs font-mono text-[#5B5B76]">
            Stack: {project.technologies.join(' · ')}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-[#202033] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#7557F5] transition-colors cursor-pointer"
          >
            Close Details
          </button>
        </div>
      </div>
    </div>
  );
}
