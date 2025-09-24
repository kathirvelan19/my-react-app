import React from 'react';
import { useApp } from '../../contexts/AppContext';
import { LineChart } from '../shared/SimpleChart';
import { Brain, AlertTriangle, Target, TrendingUp, Clock } from 'lucide-react';
import { aiInsights, sepsisRiskPrediction } from '../../data/mockData';

const AIInsights: React.FC = () => {
  const { auditLog } = useApp();

  React.useEffect(() => {
    auditLog('VIEW_AI_INSIGHTS', 'AI Module', 'Accessed AI-driven insights dashboard');
  }, [auditLog]);

  const handleInsightClick = (insight: typeof aiInsights[0]) => {
    auditLog('VIEW_AI_INSIGHT', `AI Insight ${insight.id}`, `Viewed ${insight.type} insight: ${insight.title}`);
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          AI-Driven Clinical Insights
        </h1>
        <p className="text-gray-600">
          Machine learning powered predictions and recommendations
        </p>
      </div>

      {/* AI Disclaimer */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <div className="flex items-center">
          <Brain className="w-5 h-5 text-blue-600 mr-2" />
          <p className="text-sm text-blue-800">
            <strong>AI Disclaimer:</strong> These are AI-generated suggestions based on data patterns. 
            Always confirm recommendations with established clinical guidelines and professional judgment.
          </p>
        </div>
      </div>

      {/* Critical Alerts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
        {aiInsights
          .filter(insight => insight.severity === 'critical' || insight.severity === 'high')
          .map((insight) => (
            <div 
              key={insight.id}
              className={`p-6 rounded-lg border-l-4 cursor-pointer hover:shadow-md transition-shadow ${
                insight.severity === 'critical' 
                  ? 'bg-red-50 border-red-500' 
                  : 'bg-yellow-50 border-yellow-500'
              }`}
              onClick={() => handleInsightClick(insight)}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center">
                  {insight.type === 'sepsis_risk' ? <AlertTriangle className="w-6 h-6 text-red-600 mr-3" /> :
                   insight.type === 'outbreak_prediction' ? <TrendingUp className="w-6 h-6 text-yellow-600 mr-3" /> :
                   <Target className="w-6 h-6 text-blue-600 mr-3" />}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{insight.title}</h3>
                    {insight.patientName && (
                      <p className="text-sm text-gray-600">Patient: {insight.patientName}</p>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    insight.severity === 'critical' ? 'bg-red-100 text-red-800' :
                    insight.severity === 'high' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {insight.severity.toUpperCase()}
                  </span>
                  <div className="text-xs text-gray-500 mt-1">
                    Confidence: {insight.confidence}%
                  </div>
                </div>
              </div>
              
              <p className="text-gray-700 mb-3">{insight.description}</p>
              
              {insight.recommendation && (
                <div className="bg-white p-3 rounded border">
                  <h4 className="font-medium text-gray-900 mb-1">AI Recommendation:</h4>
                  <p className="text-sm text-gray-700">{insight.recommendation}</p>
                </div>
              )}
              
              <div className="flex items-center justify-between mt-4">
                <span className="text-xs text-gray-500">
                  Generated: {new Date(insight.timestamp).toLocaleString()}
                </span>
                <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                  View Details →
                </button>
              </div>
            </div>
          ))
        }
      </div>

      {/* Predictive Analytics */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Sepsis Risk Prediction */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center mb-4">
            <TrendingUp className="w-5 h-5 text-purple-600 mr-2" />
            <h3 className="text-lg font-semibold text-gray-900">
              7-Day Sepsis Risk Forecast
            </h3>
          </div>
          <p className="text-sm text-gray-600 mb-4">
            Predictive model based on patient vitals, lab results, and historical patterns
          </p>
          
          <LineChart
            data={sepsisRiskPrediction}
            xKey="day"
            yKeys={['risk']}
            colors={['#dc2626']}
            width={400}
            height={200}
          />
          
          <div className="mt-4 p-3 bg-red-50 rounded border border-red-200">
            <div className="flex items-center text-red-800">
              <AlertTriangle className="w-4 h-4 mr-2" />
              <span className="font-medium">Peak Risk Alert</span>
            </div>
            <p className="text-sm text-red-700 mt-1">
              Risk is projected to peak on Day 6. Consider proactive monitoring and intervention.
            </p>
          </div>
        </div>

        {/* Treatment Recommendations */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center mb-4">
            <Target className="w-5 h-5 text-green-600 mr-2" />
            <h3 className="text-lg font-semibold text-gray-900">
              Treatment Optimization Engine
            </h3>
          </div>
          
          <div className="space-y-4">
            {aiInsights
              .filter(insight => insight.type === 'treatment_recommendation')
              .map((insight) => (
                <div 
                  key={insight.id}
                  className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
                  onClick={() => handleInsightClick(insight)}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900">{insight.title}</h4>
                      <p className="text-sm text-gray-600 mt-1">{insight.patientName}</p>
                      <p className="text-sm text-gray-700 mt-2">{insight.description}</p>
                    </div>
                    <span className="text-xs text-green-600 font-medium">
                      {insight.confidence}% confidence
                    </span>
                  </div>
                  
                  {insight.recommendation && (
                    <div className="mt-3 p-2 bg-green-50 rounded text-sm text-green-800">
                      💡 {insight.recommendation}
                    </div>
                  )}
                </div>
              ))
            }
          </div>
          
          <div className="mt-4 pt-4 border-t border-gray-200">
            <h4 className="font-medium text-gray-900 mb-2">Recent Model Updates</h4>
            <div className="text-sm text-gray-600 space-y-1">
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-2" />
                <span>Resistance prediction model updated - 2 hours ago</span>
              </div>
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-2" />
                <span>Sepsis risk algorithm refreshed - 4 hours ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Model Performance */}
      <div className="mt-6 bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          AI Model Performance Metrics
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">94.2%</div>
            <div className="text-sm text-gray-600">Sepsis Detection Accuracy</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">87.5%</div>
            <div className="text-sm text-gray-600">Outbreak Prediction Rate</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">91.8%</div>
            <div className="text-sm text-gray-600">Treatment Success Rate</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">2.3%</div>
            <div className="text-sm text-gray-600">False Positive Rate</div>
          </div>
        </div>
        
        <div className="mt-4 text-xs text-gray-500 text-center">
          Model performance metrics updated daily. Last training cycle: 48 hours ago
        </div>
      </div>
    </div>
  );
};

export default AIInsights;