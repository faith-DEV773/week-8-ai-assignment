import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, AlertTriangle, CheckCircle, TrendingUp } from 'lucide-react';

const AutoPartsAgentSimulation = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [time, setTime] = useState(0);
  const [metrics, setMetrics] = useState({
    defectRate: 15.0,
    downtime: 12.0,
    efficiency: 70,
    customOrders: 0
  });
  const [logs, setLogs] = useState([]);
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        setTime(t => t + 1);
        simulateProduction();
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [isRunning, time]);

  const simulateProduction = () => {
    // QC Agent simulation
    if (Math.random() < 0.3) {
      const defectType = ['Surface defect', 'Dimensional variance', 'Material flaw'][Math.floor(Math.random() * 3)];
      addLog('QC-Agent', `Detected: ${defectType}. Flagged for review.`, 'warning');
      setMetrics(m => ({
        ...m,
        defectRate: Math.max(3, m.defectRate - 0.3)
      }));
    }

    // PM Agent simulation
    if (Math.random() < 0.2) {
      const machine = ['CNC-001', 'Press-003', 'Lathe-005'][Math.floor(Math.random() * 3)];
      addLog('PM-Agent', `${machine}: Vibration anomaly detected. Maintenance scheduled.`, 'info');
      setMetrics(m => ({
        ...m,
        downtime: Math.max(2, m.downtime - 0.4)
      }));
    }

    // PO Agent simulation
    if (Math.random() < 0.25) {
      const action = ['Optimized production schedule', 'Reallocated workforce to Line 3', 'Prioritized custom order #' + (1000 + time)][Math.floor(Math.random() * 3)];
      addLog('PO-Agent', action, 'success');
      setMetrics(m => ({
        ...m,
        efficiency: Math.min(95, m.efficiency + 0.5),
        customOrders: action.includes('custom') ? m.customOrders + 1 : m.customOrders
      }));
    }

    // Random alerts
    if (Math.random() < 0.15) {
      const alertTypes = [
        { msg: 'Material shortage predicted in 48hrs', level: 'warning' },
        { msg: 'Quality threshold achieved: 97%', level: 'success' },
        { msg: 'Customer rush order received', level: 'info' }
      ];
      const alert = alertTypes[Math.floor(Math.random() * alertTypes.length)];
      addAlert(alert.msg, alert.level);
    }
  };

  const addLog = (agent, message, type) => {
    const newLog = {
      id: Date.now(),
      timestamp: new Date().toLocaleTimeString(),
      agent,
      message,
      type
    };
    setLogs(prev => [newLog, ...prev].slice(0, 8));
  };

  const addAlert = (message, level) => {
    const newAlert = { id: Date.now(), message, level };
    setAlerts(prev => [newAlert, ...prev].slice(0, 3));
  };

  const handleReset = () => {
    setIsRunning(false);
    setTime(0);
    setMetrics({
      defectRate: 15.0,
      downtime: 12.0,
      efficiency: 70,
      customOrders: 0
    });
    setLogs([]);
    setAlerts([]);
  };

  const getColorForMetric = (value, metric) => {
    if (metric === 'defectRate' || metric === 'downtime') {
      return value < 5 ? 'text-green-600' : value < 10 ? 'text-yellow-600' : 'text-red-600';
    }
    return value > 90 ? 'text-green-600' : value > 80 ? 'text-yellow-600' : 'text-red-600';
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">AutoParts Inc. AI Agent System</h1>
          <p className="text-gray-600 mb-4">Real-time simulation of multi-agent manufacturing optimization</p>
          
          <div className="flex gap-3 mb-6">
            <button
              onClick={() => setIsRunning(!isRunning)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium ${
                isRunning ? 'bg-yellow-500 hover:bg-yellow-600' : 'bg-blue-500 hover:bg-blue-600'
              } text-white transition-colors`}
            >
              {isRunning ? <><Pause size={18} /> Pause</> : <><Play size={18} /> Start</>}
            </button>
            <button
              onClick={handleReset}
              className="flex items-center gap-2 px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-medium transition-colors"
            >
              <RotateCcw size={18} /> Reset
            </button>
            <div className="ml-auto bg-gray-100 px-4 py-2 rounded-lg">
              <span className="text-gray-600 font-medium">Runtime: </span>
              <span className="text-gray-800 font-bold">{Math.floor(time / 30)}m {(time % 30) * 2}s</span>
            </div>
          </div>

          {/* Metrics Dashboard */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            <div className="bg-gradient-to-br from-red-50 to-red-100 p-4 rounded-lg">
              <div className="text-gray-600 text-sm font-medium mb-1">Defect Rate</div>
              <div className={`text-3xl font-bold ${getColorForMetric(metrics.defectRate, 'defectRate')}`}>
                {metrics.defectRate.toFixed(1)}%
              </div>
              <div className="text-xs text-gray-500 mt-1">Target: &lt;5%</div>
            </div>
            
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-lg">
              <div className="text-gray-600 text-sm font-medium mb-1">Downtime</div>
              <div className={`text-3xl font-bold ${getColorForMetric(metrics.downtime, 'downtime')}`}>
                {metrics.downtime.toFixed(1)}%
              </div>
              <div className="text-xs text-gray-500 mt-1">Target: &lt;3%</div>
            </div>
            
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg">
              <div className="text-gray-600 text-sm font-medium mb-1">Efficiency</div>
              <div className={`text-3xl font-bold ${getColorForMetric(metrics.efficiency, 'efficiency')}`}>
                {metrics.efficiency.toFixed(0)}%
              </div>
              <div className="text-xs text-gray-500 mt-1">Target: &gt;90%</div>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg">
              <div className="text-gray-600 text-sm font-medium mb-1">Custom Orders</div>
              <div className="text-3xl font-bold text-blue-600">
                {metrics.customOrders}
              </div>
              <div className="text-xs text-gray-500 mt-1">Completed</div>
            </div>
          </div>

          {/* Alerts Section */}
          {alerts.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Active Alerts</h3>
              <div className="space-y-2">
                {alerts.map(alert => (
                  <div
                    key={alert.id}
                    className={`flex items-center gap-3 p-3 rounded-lg ${
                      alert.level === 'warning' ? 'bg-yellow-50 border border-yellow-200' :
                      alert.level === 'success' ? 'bg-green-50 border border-green-200' :
                      'bg-blue-50 border border-blue-200'
                    }`}
                  >
                    {alert.level === 'warning' ? (
                      <AlertTriangle className="text-yellow-600" size={20} />
                    ) : alert.level === 'success' ? (
                      <CheckCircle className="text-green-600" size={20} />
                    ) : (
                      <TrendingUp className="text-blue-600" size={20} />
                    )}
                    <span className="text-gray-700 font-medium">{alert.message}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Agent Activity Log */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Agent Activity Log</h3>
            <div className="bg-gray-50 rounded-lg p-4 h-80 overflow-y-auto">
              {logs.length === 0 ? (
                <div className="text-center text-gray-400 py-8">
                  Click Start to begin simulation
                </div>
              ) : (
                <div className="space-y-2">
                  {logs.map(log => (
                    <div
                      key={log.id}
                      className={`p-3 rounded border-l-4 ${
                        log.type === 'warning' ? 'bg-yellow-50 border-yellow-500' :
                        log.type === 'success' ? 'bg-green-50 border-green-500' :
                        'bg-blue-50 border-blue-500'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <span className="font-semibold text-gray-800">{log.agent}</span>
                          <span className="text-gray-500 text-sm ml-2">{log.timestamp}</span>
                        </div>
                      </div>
                      <div className="text-gray-700 mt-1">{log.message}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Architecture Diagram */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">System Architecture</h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-purple-50 border-2 border-purple-300 rounded-lg p-4">
              <h4 className="font-bold text-purple-800 mb-2">QC-Agent</h4>
              <p className="text-sm text-gray-700">Computer vision defect detection and real-time quality monitoring</p>
            </div>
            <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-4">
              <h4 className="font-bold text-blue-800 mb-2">PM-Agent</h4>
              <p className="text-sm text-gray-700">Predictive maintenance using IoT sensor analytics</p>
            </div>
            <div className="bg-green-50 border-2 border-green-300 rounded-lg p-4">
              <h4 className="font-bold text-green-800 mb-2">PO-Agent</h4>
              <p className="text-sm text-gray-700">Production orchestration and resource optimization</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AutoPartsAgentSimulation;