// Fallback project catalogue. The CMS copy in backend/data overrides this
// whenever the API is reachable; this keeps the page usable if it is not.
export const DEFAULT_PROJECTS = [
  {
    id: 1,
    slug: "mpesa",
    title: "Safaricom M-PESA Super App Backend",
    category: "Fintech",
    type: "Backend API",
    status: "Live",
    rating: 4.9,
    image: "https://res.cloudinary.com/dril6qcv0/image/upload/v1762084656/Mpesa_a8hahk.jpg",
    imageAlt: "Modern payment terminal with contactless card reader on white desk in bright office",
    description: "Java & Spring Boot microservices powering Ethiopia's leading mobile money super app for 1M+ active users across push notifications, mini-app backends (uShop), Apache Kafka analytics, and cross-app telemetry.",
    fullDescription: `Safaricom M-PESA Super App Backend powers Ethiopia's leading mobile money ecosystem, serving over 1 million active users with 99.9% uptime and sub-second response times.\n\nKey technical achievements include building high-throughput Java/Spring Boot microservices, event-driven analytics pipelines with Apache Kafka and PostgreSQL, GraphQL & mini-app backends (including uShop), and a cross-app event-tracking and failure-attribution platform across Kotlin, Flutter, and JS mini-apps with offline-first SDKs, Keycloak auth, Firebase Crashlytics, and automated alerting.`,
    technologies: ["Java", "Spring Boot", "PostgreSQL", "Apache Kafka", "GraphQL", "Docker", "Kubernetes", "Keycloak"],
    demoUrl: null,
    githubUrl: "https://github.com/abrs7",
    metrics: [
    { value: "1M+", label: "Active Users" },
    { value: "Kafka", label: "Event Pipeline" },
    { value: "99.9%", label: "Uptime" }],

    detailedMetrics: [
    { value: "1M+", label: "Active Users", description: "Serving over a million mobile money customers" },
    { value: "99.9%", label: "System Uptime", description: "Reliable 24/7 digital channel availability" },
    { value: "3 SDKs", label: "Cross-App Telemetry", description: "Offline-first tracking across Kotlin, Flutter & JS" },
    { value: "Kafka", label: "Analytics Pipeline", description: "Real-time event ingestion into PostgreSQL" },
    { value: "GraphQL", label: "Mini-App APIs", description: "Unified backend powering uShop & partner mini-apps" },
    { value: "Keycloak", label: "Identity & Security", description: "Centralized auth & multi-channel failure alerts" }],

    features: [
    {
      title: "High-Availability Spring Boot Services",
      description: "Resilient microservices handling core super app workflows and push notifications"
    },
    {
      title: "Mini-App Backends & uShop",
      description: "Scalable GraphQL and REST backends supporting partner mini-app ecosystems"
    },
    {
      title: "Kafka + PostgreSQL Analytics",
      description: "Apache Kafka event pipelines feeding structured real-time operational analytics"
    },
    {
      title: "Cross-App Failure Attribution",
      description: "Offline-first telemetry SDK integrated with Firebase Crashlytics and Email/SMS/MS Teams alerts"
    }],

    architectureDiagram: "https://images.unsplash.com/photo-1705579607707-717fb965145f",
    architectureDiagramAlt: "Complex system architecture diagram showing microservices, databases, and API connections on multiple monitors",
    architectureDetails: [
    {
      component: "API Gateway",
      description: "Handles authentication, rate limiting, and request routing to microservices"
    },
    {
      component: "Payment Service",
      description: "Core payment processing logic with strict transaction state management"
    },
    {
      component: "Event Streaming (Kafka)",
      description: "Asynchronous settlement, auditing, and real-time fraud evaluation"
    },
    {
      component: "Notification Service",
      description: "Handles webhooks, SMS, and push notifications for transaction events"
    }],

    codeSnippets: [
    {
      title: "Payment Processing Endpoint",
      language: "python",
      code: `@api_view(['POST'])
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
def process_payment(request):
    serializer = PaymentSerializer(data=request.data)
    if serializer.is_valid():
        payment = PaymentProcessor.process(
            amount=serializer.validated_data['amount'],
            currency=serializer.validated_data['currency'],
            merchant_id=request.user.merchant.id
        )
        return Response(PaymentResponseSerializer(payment).data)
    return Response(serializer.errors, status=400)`,
      description: "Main payment processing endpoint with authentication and validation"
    }],

    businessImpact: [
    {
      title: "Scale & Reliability",
      description: "Supports 1M+ active users across core digital channels at 99.9% uptime"
    },
    {
      title: "Faster Incident Resolution",
      description: "Automated failure attribution and multi-channel alerting across Kotlin, Flutter & JS mini-apps"
    },
    {
      title: "Ecosystem Expansion",
      description: "Accelerated partner mini-app integrations including uShop across Ethiopian fintech segments"
    }]

  },
  {
    id: 2,
    slug: "ml-recommendations",
    title: "ML Recommendation Engine",
    category: "Machine Learning",
    type: "Data Science",
    status: "Live",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1718067538670-a07d48fa35bf",
    imageAlt: "Data scientist analyzing machine learning models on multiple screens showing graphs and neural network visualizations",
    description: "Advanced recommendation system using collaborative filtering and deep learning to personalize user experiences with 40% improvement in engagement.",
    fullDescription: `ML Recommendation Engine is a sophisticated machine learning system that leverages collaborative filtering, content-based filtering, and deep learning techniques to provide personalized recommendations. The system processes user behavior data in real-time to deliver highly relevant suggestions.\n\nThe engine has achieved a 40% improvement in user engagement metrics and a 25% increase in conversion rates. It handles over 100,000 recommendation requests per minute with sub-100ms latency.`,
    technologies: ["Python", "TensorFlow", "Scikit-learn", "Apache Kafka", "MongoDB", "FastAPI", "Docker", "Kubernetes"],
    demoUrl: null,
    githubUrl: "https://github.com/abrs7",
    metrics: [
    { value: "40%", label: "Engagement ↑" },
    { value: "100K", label: "Req/Min" },
    { value: "95ms", label: "Latency" }],

    detailedMetrics: [
    { value: "40%", label: "Engagement Improvement", description: "Significant increase in user interaction" },
    { value: "100K", label: "Requests per Minute", description: "High-throughput recommendation serving" },
    { value: "95ms", label: "Average Latency", description: "Real-time recommendation delivery" },
    { value: "25%", label: "Conversion Rate Increase", description: "Better recommendation accuracy" },
    { value: "92%", label: "Model Accuracy", description: "Highly accurate predictions" },
    { value: "5M+", label: "Users Served", description: "Large-scale user base" }],

    features: [
    {
      title: "Hybrid Filtering",
      description: "Combines collaborative and content-based filtering for optimal results"
    },
    {
      title: "Real-time Processing",
      description: "Processes user interactions in real-time for immediate recommendations"
    },
    {
      title: "A/B Testing Framework",
      description: "Built-in experimentation platform for model optimization"
    },
    {
      title: "Scalable Architecture",
      description: "Kubernetes-based deployment supporting millions of users"
    }],

    architectureDiagram: "https://images.unsplash.com/photo-1572982408141-5444f29ca3ca",
    architectureDiagramAlt: "Machine learning pipeline architecture diagram showing data flow from user interactions to recommendation models",
    architectureDetails: [
    {
      component: "Data Ingestion Layer",
      description: "Apache Kafka streams for real-time user behavior data collection"
    },
    {
      component: "Feature Engineering",
      description: "Automated feature extraction and transformation pipeline"
    },
    {
      component: "Model Training Pipeline",
      description: "Automated retraining with MLOps best practices"
    },
    {
      component: "Serving Layer",
      description: "FastAPI-based high-performance recommendation serving"
    }],

    codeSnippets: [
    {
      title: "Collaborative Filtering Model",
      language: "python",
      code: `class CollaborativeFilteringModel:
    def __init__(self, n_factors=50):
        self.n_factors = n_factors
        self.model = NeuralCollaborativeFiltering(n_factors)
    
    def train(self, interactions_df):
        user_item_matrix = self.create_matrix(interactions_df)
        self.model.fit(user_item_matrix, epochs=100)
    
    def predict(self, user_id, item_ids):
        return self.model.predict(user_id, item_ids)`,
      description: "Core collaborative filtering implementation using neural networks"
    }],

    businessImpact: [
    {
      title: "User Engagement",
      description: "40% increase in user session duration and interaction rates"
    },
    {
      title: "Revenue Impact",
      description: "25% improvement in conversion rates and sales"
    },
    {
      title: "Operational Efficiency",
      description: "Automated recommendation generation reducing manual curation by 80%"
    }]

  },
  {
    id: 3,
    slug: "automation",
    title: "Workflow Automation Platform",
    category: "Enterprise Software",
    type: "Backend API",
    status: "Live",
    rating: 4.8,
    image: "https://res.cloudinary.com/dril6qcv0/image/upload/v1762084656/GAFG_vzf2vi.png",
    imageAlt: "Business workflow automation dashboard on laptop screen showing process diagrams and task management interface",
    description: "Control-M & AWS Batch orchestration automating 65+ critical financial jobs with 20% process optimization and 99.9% reliability.",
    fullDescription: `Enterprise Workflow Automation solution built for US financial services operations at Global Atlantic Financial Group. Automated 65+ mission-critical batch jobs using BMC Control-M and AWS Batch, achieving 20% process optimization and 99.9% uptime.\n\nThe solution includes dependency-aware scheduling, automated retry handling, proactive SLA alerting, and comprehensive runbooks across distributed cloud infrastructure.`,
    technologies: ["Control-M", "AWS Batch", "Python", "Docker", "CloudWatch", "Linux"],
    demoUrl: null,
    githubUrl: "https://github.com/abrs7",
    metrics: [
    { value: "65+", label: "Batch Jobs" },
    { value: "20%", label: "Optimized" },
    { value: "99.9%", label: "Uptime" }],

    detailedMetrics: [
    { value: "65+", label: "Automated Jobs", description: "Critical financial batch workflows orchestrated" },
    { value: "20%", label: "Process Optimization", description: "Streamlined operations & reduced manual effort" },
    { value: "99.9%", label: "Pipeline Uptime", description: "Reliable scheduled execution & SLA tracking" },
    { value: "AWS", label: "Cloud Batch", description: "Hybrid Control-M and AWS Batch integration" },
    { value: "24/7", label: "Alerting", description: "Proactive failure escalation and recovery" },
    { value: "US", label: "Remote Delivery", description: "Cross-timezone US financial services collaboration" }],

    features: [
    {
      title: "Visual Workflow Designer",
      description: "Drag-and-drop interface for creating complex business workflows"
    },
    {
      title: "Real-time Monitoring",
      description: "Live workflow execution tracking with detailed analytics"
    },
    {
      title: "Smart Notifications",
      description: "Intelligent alerting system for workflow events and exceptions"
    },
    {
      title: "Role-based Access",
      description: "Granular permissions and multi-tenant architecture"
    }],

    architectureDiagram: "https://images.unsplash.com/photo-1540979587189-4f7209cf1906",
    architectureDiagramAlt: "Enterprise software architecture showing microservices, workflow engine, and integration layers",
    architectureDetails: [
    {
      component: "Workflow Engine",
      description: "Core orchestration engine handling workflow execution and state management"
    },
    {
      component: "Integration Hub",
      description: "Manages connections to 50+ third-party services and APIs"
    },
    {
      component: "Analytics Engine",
      description: "Real-time workflow performance monitoring and reporting"
    },
    {
      component: "Notification Service",
      description: "Multi-channel notification system for workflow events"
    }],

    codeSnippets: [
    {
      title: "Workflow Execution Engine",
      language: "javascript",
      code: `class WorkflowEngine {
    async executeWorkflow(workflowId, context) {
        const workflow = await this.getWorkflow(workflowId);
        const execution = new WorkflowExecution(workflow, context);
        
        try {
            await execution.start();
            return { status: 'success', executionId: execution.id };
        } catch (error) {
            await this.handleError(execution, error);
            throw error;
        }
    }
}`,
      description: "Core workflow execution engine with error handling and state management"
    }],

    businessImpact: [
    {
      title: "Process Efficiency",
      description: "20% process optimization across automated enterprise batch workflows"
    },
    {
      title: "Operational Reliability",
      description: "99.9% uptime across 65+ critical financial batch jobs"
    },
    {
      title: "Cloud Integration",
      description: "Seamless hybrid orchestration bridging Control-M with AWS Batch"
    }]

  },
  {
    id: 4,
    slug: "analytics",
    title: "Real-time Analytics Dashboard",
    category: "Data Visualization",
    type: "Frontend",
    status: "Completed",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1630540926052-5c8a71baf0fb",
    imageAlt: "Multiple monitors displaying real-time analytics dashboards with colorful charts, graphs, and data visualizations",
    description: "Interactive analytics dashboard providing real-time insights with advanced data visualization and customizable reporting capabilities.",
    fullDescription: `Real-time Analytics Dashboard is a comprehensive data visualization platform that provides instant insights into business metrics and KPIs. The dashboard processes millions of data points in real-time and presents them through interactive charts, graphs, and custom visualizations.\n\nThe platform supports custom dashboard creation, automated reporting, and advanced filtering capabilities. It integrates with multiple data sources and provides role-based access to different analytics views.`,
    technologies: ["React", "D3.js", "TypeScript", "WebSocket", "Chart.js", "Tailwind CSS", "Vite", "Zustand"],
    demoUrl: null,
    githubUrl: "https://github.com/abrs7",
    metrics: [
    { value: "1M+", label: "Data Points" },
    { value: "Real-time", label: "Updates" },
    { value: "15+", label: "Chart Types" }],

    detailedMetrics: [
    { value: "1M+", label: "Data Points Processed", description: "High-volume data processing capability" },
    { value: "Real-time", label: "Data Updates", description: "Live data streaming and visualization" },
    { value: "15+", label: "Chart Types", description: "Diverse visualization options" },
    { value: "500ms", label: "Update Latency", description: "Near real-time data refresh" },
    { value: "95%", label: "User Satisfaction", description: "High user adoption rate" },
    { value: "24/7", label: "Monitoring", description: "Continuous data availability" }],

    features: [
    {
      title: "Custom Dashboards",
      description: "Drag-and-drop dashboard builder with personalized layouts"
    },
    {
      title: "Real-time Streaming",
      description: "WebSocket-based live data updates with sub-second latency"
    },
    {
      title: "Advanced Filtering",
      description: "Multi-dimensional filtering and drill-down capabilities"
    },
    {
      title: "Export & Sharing",
      description: "PDF/Excel export and dashboard sharing functionality"
    }],

    architectureDiagram: "https://images.unsplash.com/photo-1516383274235-5f42d6c6426d",
    architectureDiagramAlt: "Data visualization architecture showing real-time data pipeline from sources to dashboard components",
    architectureDetails: [
    {
      component: "Data Ingestion",
      description: "Real-time data streaming from multiple sources via WebSocket connections"
    },
    {
      component: "Visualization Engine",
      description: "D3.js-powered custom chart rendering with interactive capabilities"
    },
    {
      component: "State Management",
      description: "Zustand-based state management for dashboard configuration and data"
    },
    {
      component: "Export Service",
      description: "Server-side rendering for PDF/Excel export generation"
    }],

    codeSnippets: [
    {
      title: "Real-time Data Hook",
      language: "typescript",
      code: `const useRealTimeData = (endpoint: string) => {
    const [data, setData] = useState<DataPoint[]>([]);
    const [isConnected, setIsConnected] = useState(false);
    
    useEffect(() => {
        const ws = new WebSocket(\`ws://localhost:8080/\${endpoint}\`);
        
        ws.onopen = () => setIsConnected(true);
        ws.onmessage = (event) => {
            const newData = JSON.parse(event.data);
            setData(prev => [...prev.slice(-999), newData]);
        };
        
        return () => ws.close();
    }, [endpoint]);
    
    return { data, isConnected };
};`,
      description: "Custom React hook for real-time data streaming via WebSocket"
    }],

    businessImpact: [
    {
      title: "Decision Speed",
      description: "50% faster decision-making through real-time insights"
    },
    {
      title: "Data Accessibility",
      description: "Democratized data access across all organizational levels"
    },
    {
      title: "Operational Visibility",
      description: "Complete visibility into business operations and performance"
    }]

  },
  {
    id: 5,
    slug: "microservices",
    title: "E-commerce Microservices",
    category: "E-commerce",
    type: "Backend API",
    status: "Live",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1577385079498-710ba72c9c3d",
    imageAlt: "Modern e-commerce backend infrastructure with server racks and network equipment in data center",
    description: "Scalable microservices architecture for e-commerce platform handling high-volume transactions with advanced inventory management and order processing.",
    fullDescription: `E-commerce Microservices platform is a comprehensive backend solution designed to handle high-volume e-commerce operations. The system is built using microservices architecture with independent services for user management, product catalog, inventory, orders, payments, and notifications.\n\nThe platform handles over 10,000 concurrent users and processes thousands of orders daily with 99.9% uptime. It features advanced inventory management, real-time stock updates, and automated order fulfillment workflows.`,
    technologies: ["Java", "Spring Boot", "PostgreSQL", "Apache Kafka", "Redis", "Docker", "Kubernetes", "Elasticsearch"],
    demoUrl: null,
    githubUrl: "https://github.com/abrs7",
    metrics: [
    { value: "10K+", label: "Concurrent Users" },
    { value: "99.9%", label: "Uptime" },
    { value: "1000+", label: "Orders/Day" }],

    detailedMetrics: [
    { value: "10K+", label: "Concurrent Users", description: "High-traffic handling capability" },
    { value: "99.9%", label: "System Uptime", description: "Reliable service availability" },
    { value: "1000+", label: "Daily Orders", description: "High-volume order processing" },
    { value: "200ms", label: "API Response Time", description: "Fast service responses" },
    { value: "12", label: "Microservices", description: "Modular architecture design" },
    { value: "50K+", label: "Products Managed", description: "Large catalog support" }],

    features: [
    {
      title: "Service Mesh",
      description: "Istio-based service mesh for secure inter-service communication"
    },
    {
      title: "Event-Driven Architecture",
      description: "Apache Kafka for asynchronous event processing and data streaming"
    },
    {
      title: "Auto-Scaling",
      description: "Kubernetes HPA for automatic scaling based on traffic patterns"
    },
    {
      title: "Circuit Breaker",
      description: "Resilience patterns for fault tolerance and graceful degradation"
    }],

    architectureDiagram: "https://images.unsplash.com/photo-1729338669269-7b11843187f1",
    architectureDiagramAlt: "Microservices architecture diagram showing interconnected services, databases, and message queues",
    architectureDetails: [
    {
      component: "API Gateway",
      description: "Central entry point for all client requests with authentication and routing"
    },
    {
      component: "Service Registry",
      description: "Eureka-based service discovery for dynamic service registration"
    },
    {
      component: "Message Broker",
      description: "Apache Kafka for event streaming and asynchronous communication"
    },
    {
      component: "Monitoring Stack",
      description: "Prometheus and Grafana for comprehensive system monitoring"
    }],

    codeSnippets: [
    {
      title: "Order Service Implementation",
      language: "java",
      code: `@RestController
@RequestMapping("/api/orders")
public class OrderController {
    
    @Autowired
    private OrderService orderService;
    
    @PostMapping
    public ResponseEntity<OrderResponse> createOrder(@RequestBody OrderRequest request) {
        try {
            Order order = orderService.processOrder(request);
            return ResponseEntity.ok(new OrderResponse(order));
        } catch (InsufficientInventoryException e) {
            return ResponseEntity.badRequest().body(new ErrorResponse(e.getMessage()));
        }
    }
}`,
      description: "Order processing endpoint with inventory validation and error handling"
    }],

    businessImpact: [
    {
      title: "Scalability",
      description: "Platform scales to handle 10x traffic increases during peak seasons"
    },
    {
      title: "Reliability",
      description: "99.9% uptime ensuring continuous business operations"
    },
    {
      title: "Performance",
      description: "Sub-200ms API response times improving user experience"
    }]

  }];
