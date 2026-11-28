"""Default seed data matching the current CV and LinkedIn recommendations."""

DEFAULT_PORTFOLIO_DATA = {
    "site_profile": [
        {
            "id": 1,
            "fullName": "Abraham Asrat",
            "headline": "Senior Backend Engineer",
            "tagline": "Java & Spring Boot \u00b7 Fintech & Payments",
            "profileImage": "",
            "profileImageAlt": "Abraham Asrat",
        }
    ],
    "projects": [
        {
            "id": 1,
            "slug": "mpesa",
            "title": "Safaricom M-PESA Super App Backend",
            "category": "Fintech",
            "type": "Backend API",
            "status": "Live",
            "rating": 4.9,
            "image": "https://res.cloudinary.com/dril6qcv0/image/upload/v1762084656/Mpesa_a8hahk.jpg",
            "imageAlt": "Modern payment terminal with contactless card reader on white desk in bright office",
            "description": "Java & Spring Boot microservices powering Ethiopia's leading mobile money super app for 1M+ active users across push notifications, mini-app backends (uShop), Apache Kafka analytics, and cross-app telemetry.",
            "fullDescription": "Safaricom M-PESA Super App Backend powers Ethiopia's leading mobile money ecosystem, serving over 1 million active users with 99.9% uptime and sub-second response times.\n\nKey technical achievements include building high-throughput Java/Spring Boot microservices, event-driven analytics pipelines with Apache Kafka and PostgreSQL, GraphQL & mini-app backends (including uShop), and a cross-app event-tracking and failure-attribution platform across Kotlin, Flutter, and JS mini-apps with offline-first SDKs, Keycloak auth, Firebase Crashlytics, and automated alerting.",
            "technologies": [
                "Java",
                "Spring Boot",
                "PostgreSQL",
                "Apache Kafka",
                "GraphQL",
                "Docker",
                "Kubernetes",
                "Keycloak"
            ],
            "demoUrl": None,
            "githubUrl": "https://github.com/abrs7",
            "metrics": [
                {
                    "value": "1M+",
                    "label": "Active Users"
                },
                {
                    "value": "Kafka",
                    "label": "Event Pipeline"
                },
                {
                    "value": "99.9%",
                    "label": "Uptime"
                }
            ],
            "detailedMetrics": [
                {
                    "value": "1M+",
                    "label": "Active Users",
                    "description": "Serving over a million mobile money customers"
                },
                {
                    "value": "99.9%",
                    "label": "System Uptime",
                    "description": "Reliable 24/7 digital channel availability"
                },
                {
                    "value": "3 SDKs",
                    "label": "Cross-App Telemetry",
                    "description": "Offline-first tracking across Kotlin, Flutter & JS"
                },
                {
                    "value": "Kafka",
                    "label": "Analytics Pipeline",
                    "description": "Real-time event ingestion into PostgreSQL"
                },
                {
                    "value": "GraphQL",
                    "label": "Mini-App APIs",
                    "description": "Unified backend powering uShop & partner mini-apps"
                },
                {
                    "value": "Keycloak",
                    "label": "Identity & Security",
                    "description": "Centralized auth & multi-channel failure alerts"
                }
            ],
            "features": [
                {
                    "title": "High-Availability Spring Boot Services",
                    "description": "Resilient microservices handling core super app workflows and push notifications"
                },
                {
                    "title": "Mini-App Backends & uShop",
                    "description": "Scalable GraphQL and REST backends supporting partner mini-app ecosystems"
                },
                {
                    "title": "Kafka + PostgreSQL Analytics",
                    "description": "Apache Kafka event pipelines feeding structured real-time operational analytics"
                },
                {
                    "title": "Cross-App Failure Attribution",
                    "description": "Offline-first telemetry SDK integrated with Firebase Crashlytics and Email/SMS/MS Teams alerts"
                }
            ],
            "architectureDiagram": "https://images.unsplash.com/photo-1705579607707-717fb965145f",
            "architectureDiagramAlt": "Complex system architecture diagram showing microservices, databases, and API connections on multiple monitors",
            "architectureDetails": [
                {
                    "component": "API Gateway",
                    "description": "Handles authentication, rate limiting, and request routing to microservices"
                },
                {
                    "component": "Payment Service",
                    "description": "Core payment processing logic with strict transaction state management"
                },
                {
                    "component": "Event Streaming (Kafka)",
                    "description": "Asynchronous settlement, auditing, and real-time fraud evaluation"
                },
                {
                    "component": "Notification Service",
                    "description": "Handles webhooks, SMS, and push notifications for transaction events"
                }
            ],
            "codeSnippets": [
                {
                    "title": "Payment Processing Endpoint",
                    "language": "python",
                    "code": "@api_view(['POST'])\n@authentication_classes([JWTAuthentication])\n@permission_classes([IsAuthenticated])\ndef process_payment(request):\n    serializer = PaymentSerializer(data=request.data)\n    if serializer.is_valid():\n        payment = PaymentProcessor.process(\n            amount=serializer.validated_data['amount'],\n            currency=serializer.validated_data['currency'],\n            merchant_id=request.user.merchant.id\n        )\n        return Response(PaymentResponseSerializer(payment).data)\n    return Response(serializer.errors, status=400)",
                    "description": "Main payment processing endpoint with authentication and validation"
                }
            ],
            "businessImpact": [
                {
                    "title": "Scale & Reliability",
                    "description": "Supports 1M+ active users across core digital channels at 99.9% uptime"
                },
                {
                    "title": "Faster Incident Resolution",
                    "description": "Automated failure attribution and multi-channel alerting across Kotlin, Flutter & JS mini-apps"
                },
                {
                    "title": "Ecosystem Expansion",
                    "description": "Accelerated partner mini-app integrations including uShop across Ethiopian fintech segments"
                }
            ]
        },
        {
            "id": 2,
            "slug": "ml-recommendations",
            "title": "ML Recommendation Engine",
            "category": "Machine Learning",
            "type": "Data Science",
            "status": "Live",
            "rating": 4.7,
            "image": "https://images.unsplash.com/photo-1718067538670-a07d48fa35bf",
            "imageAlt": "Data scientist analyzing machine learning models on multiple screens showing graphs and neural network visualizations",
            "description": "Advanced recommendation system using collaborative filtering and deep learning to personalize user experiences with 40% improvement in engagement.",
            "fullDescription": "ML Recommendation Engine is a sophisticated machine learning system that leverages collaborative filtering, content-based filtering, and deep learning techniques to provide personalized recommendations. The system processes user behavior data in real-time to deliver highly relevant suggestions.\n\nThe engine has achieved a 40% improvement in user engagement metrics and a 25% increase in conversion rates. It handles over 100,000 recommendation requests per minute with sub-100ms latency.",
            "technologies": [
                "Python",
                "TensorFlow",
                "Scikit-learn",
                "Apache Kafka",
                "MongoDB",
                "FastAPI",
                "Docker",
                "Kubernetes"
            ],
            "demoUrl": None,
            "githubUrl": "https://github.com/abrs7",
            "metrics": [
                {
                    "value": "40%",
                    "label": "Engagement ↑"
                },
                {
                    "value": "100K",
                    "label": "Req/Min"
                },
                {
                    "value": "95ms",
                    "label": "Latency"
                }
            ],
            "detailedMetrics": [
                {
                    "value": "40%",
                    "label": "Engagement Improvement",
                    "description": "Significant increase in user interaction"
                },
                {
                    "value": "100K",
                    "label": "Requests per Minute",
                    "description": "High-throughput recommendation serving"
                },
                {
                    "value": "95ms",
                    "label": "Average Latency",
                    "description": "Real-time recommendation delivery"
                },
                {
                    "value": "25%",
                    "label": "Conversion Rate Increase",
                    "description": "Better recommendation accuracy"
                },
                {
                    "value": "92%",
                    "label": "Model Accuracy",
                    "description": "Highly accurate predictions"
                },
                {
                    "value": "5M+",
                    "label": "Users Served",
                    "description": "Large-scale user base"
                }
            ],
            "features": [
                {
                    "title": "Hybrid Filtering",
                    "description": "Combines collaborative and content-based filtering for optimal results"
                },
                {
                    "title": "Real-time Processing",
                    "description": "Processes user interactions in real-time for immediate recommendations"
                },
                {
                    "title": "A/B Testing Framework",
                    "description": "Built-in experimentation platform for model optimization"
                },
                {
                    "title": "Scalable Architecture",
                    "description": "Kubernetes-based deployment supporting millions of users"
                }
            ],
            "architectureDiagram": "https://images.unsplash.com/photo-1572982408141-5444f29ca3ca",
            "architectureDiagramAlt": "Machine learning pipeline architecture diagram showing data flow from user interactions to recommendation models",
            "architectureDetails": [
                {
                    "component": "Data Ingestion Layer",
                    "description": "Apache Kafka streams for real-time user behavior data collection"
                },
                {
                    "component": "Feature Engineering",
                    "description": "Automated feature extraction and transformation pipeline"
                },
                {
                    "component": "Model Training Pipeline",
                    "description": "Automated retraining with MLOps best practices"
                },
                {
                    "component": "Serving Layer",
                    "description": "FastAPI-based high-performance recommendation serving"
                }
            ],
            "codeSnippets": [
                {
                    "title": "Collaborative Filtering Model",
                    "language": "python",
                    "code": "class CollaborativeFilteringModel:\n    def __init__(self, n_factors=50):\n        self.n_factors = n_factors\n        self.model = NeuralCollaborativeFiltering(n_factors)\n    \n    def train(self, interactions_df):\n        user_item_matrix = self.create_matrix(interactions_df)\n        self.model.fit(user_item_matrix, epochs=100)\n    \n    def predict(self, user_id, item_ids):\n        return self.model.predict(user_id, item_ids)",
                    "description": "Core collaborative filtering implementation using neural networks"
                }
            ],
            "businessImpact": [
                {
                    "title": "User Engagement",
                    "description": "40% increase in user session duration and interaction rates"
                },
                {
                    "title": "Revenue Impact",
                    "description": "25% improvement in conversion rates and sales"
                },
                {
                    "title": "Operational Efficiency",
                    "description": "Automated recommendation generation reducing manual curation by 80%"
                }
            ]
        },
        {
            "id": 3,
            "slug": "automation",
            "title": "Workflow Automation Platform",
            "category": "Enterprise Software",
            "type": "Backend API",
            "status": "Live",
            "rating": 4.8,
            "image": "https://res.cloudinary.com/dril6qcv0/image/upload/v1762084656/GAFG_vzf2vi.png",
            "imageAlt": "Business workflow automation dashboard on laptop screen showing process diagrams and task management interface",
            "description": "Control-M & AWS Batch orchestration automating 65+ critical financial jobs with 20% process optimization and 99.9% reliability.",
            "fullDescription": "Enterprise Workflow Automation solution built for US financial services operations at Global Atlantic Financial Group. Automated 65+ mission-critical batch jobs using BMC Control-M and AWS Batch, achieving 20% process optimization and 99.9% uptime.\n\nThe solution includes dependency-aware scheduling, automated retry handling, proactive SLA alerting, and comprehensive runbooks across distributed cloud infrastructure.",
            "technologies": [
                "Control-M",
                "AWS Batch",
                "Python",
                "Docker",
                "CloudWatch",
                "Linux"
            ],
            "demoUrl": None,
            "githubUrl": "https://github.com/abrs7",
            "metrics": [
                {
                    "value": "65+",
                    "label": "Batch Jobs"
                },
                {
                    "value": "20%",
                    "label": "Optimized"
                },
                {
                    "value": "99.9%",
                    "label": "Uptime"
                }
            ],
            "detailedMetrics": [
                {
                    "value": "65+",
                    "label": "Automated Jobs",
                    "description": "Critical financial batch workflows orchestrated"
                },
                {
                    "value": "20%",
                    "label": "Process Optimization",
                    "description": "Streamlined operations & reduced manual effort"
                },
                {
                    "value": "99.9%",
                    "label": "Pipeline Uptime",
                    "description": "Reliable scheduled execution & SLA tracking"
                },
                {
                    "value": "AWS",
                    "label": "Cloud Batch",
                    "description": "Hybrid Control-M and AWS Batch integration"
                },
                {
                    "value": "24/7",
                    "label": "Alerting",
                    "description": "Proactive failure escalation and recovery"
                },
                {
                    "value": "US",
                    "label": "Remote Delivery",
                    "description": "Cross-timezone US financial services collaboration"
                }
            ],
            "features": [
                {
                    "title": "Visual Workflow Designer",
                    "description": "Drag-and-drop interface for creating complex business workflows"
                },
                {
                    "title": "Real-time Monitoring",
                    "description": "Live workflow execution tracking with detailed analytics"
                },
                {
                    "title": "Smart Notifications",
                    "description": "Intelligent alerting system for workflow events and exceptions"
                },
                {
                    "title": "Role-based Access",
                    "description": "Granular permissions and multi-tenant architecture"
                }
            ],
            "architectureDiagram": "https://images.unsplash.com/photo-1540979587189-4f7209cf1906",
            "architectureDiagramAlt": "Enterprise software architecture showing microservices, workflow engine, and integration layers",
            "architectureDetails": [
                {
                    "component": "Workflow Engine",
                    "description": "Core orchestration engine handling workflow execution and state management"
                },
                {
                    "component": "Integration Hub",
                    "description": "Manages connections to 50+ third-party services and APIs"
                },
                {
                    "component": "Analytics Engine",
                    "description": "Real-time workflow performance monitoring and reporting"
                },
                {
                    "component": "Notification Service",
                    "description": "Multi-channel notification system for workflow events"
                }
            ],
            "codeSnippets": [
                {
                    "title": "Workflow Execution Engine",
                    "language": "javascript",
                    "code": "class WorkflowEngine {\n    async executeWorkflow(workflowId, context) {\n        const workflow = await this.getWorkflow(workflowId);\n        const execution = new WorkflowExecution(workflow, context);\n        \n        try {\n            await execution.start();\n            return { status: 'success', executionId: execution.id };\n        } catch (error) {\n            await this.handleError(execution, error);\n            throw error;\n        }\n    }\n}",
                    "description": "Core workflow execution engine with error handling and state management"
                }
            ],
            "businessImpact": [
                {
                    "title": "Process Efficiency",
                    "description": "20% process optimization across automated enterprise batch workflows"
                },
                {
                    "title": "Operational Reliability",
                    "description": "99.9% uptime across 65+ critical financial batch jobs"
                },
                {
                    "title": "Cloud Integration",
                    "description": "Seamless hybrid orchestration bridging Control-M with AWS Batch"
                }
            ]
        },
        {
            "id": 4,
            "slug": "analytics",
            "title": "Real-time Analytics Dashboard",
            "category": "Data Visualization",
            "type": "Frontend",
            "status": "Completed",
            "rating": 4.6,
            "image": "https://images.unsplash.com/photo-1630540926052-5c8a71baf0fb",
            "imageAlt": "Multiple monitors displaying real-time analytics dashboards with colorful charts, graphs, and data visualizations",
            "description": "Interactive analytics dashboard providing real-time insights with advanced data visualization and customizable reporting capabilities.",
            "fullDescription": "Real-time Analytics Dashboard is a comprehensive data visualization platform that provides instant insights into business metrics and KPIs. The dashboard processes millions of data points in real-time and presents them through interactive charts, graphs, and custom visualizations.\n\nThe platform supports custom dashboard creation, automated reporting, and advanced filtering capabilities. It integrates with multiple data sources and provides role-based access to different analytics views.",
            "technologies": [
                "React",
                "D3.js",
                "TypeScript",
                "WebSocket",
                "Chart.js",
                "Tailwind CSS",
                "Vite",
                "Zustand"
            ],
            "demoUrl": None,
            "githubUrl": "https://github.com/abrs7",
            "metrics": [
                {
                    "value": "1M+",
                    "label": "Data Points"
                },
                {
                    "value": "Real-time",
                    "label": "Updates"
                },
                {
                    "value": "15+",
                    "label": "Chart Types"
                }
            ],
            "detailedMetrics": [
                {
                    "value": "1M+",
                    "label": "Data Points Processed",
                    "description": "High-volume data processing capability"
                },
                {
                    "value": "Real-time",
                    "label": "Data Updates",
                    "description": "Live data streaming and visualization"
                },
                {
                    "value": "15+",
                    "label": "Chart Types",
                    "description": "Diverse visualization options"
                },
                {
                    "value": "500ms",
                    "label": "Update Latency",
                    "description": "Near real-time data refresh"
                },
                {
                    "value": "95%",
                    "label": "User Satisfaction",
                    "description": "High user adoption rate"
                },
                {
                    "value": "24/7",
                    "label": "Monitoring",
                    "description": "Continuous data availability"
                }
            ],
            "features": [
                {
                    "title": "Custom Dashboards",
                    "description": "Drag-and-drop dashboard builder with personalized layouts"
                },
                {
                    "title": "Real-time Streaming",
                    "description": "WebSocket-based live data updates with sub-second latency"
                },
                {
                    "title": "Advanced Filtering",
                    "description": "Multi-dimensional filtering and drill-down capabilities"
                },
                {
                    "title": "Export & Sharing",
                    "description": "PDF/Excel export and dashboard sharing functionality"
                }
            ],
            "architectureDiagram": "https://images.unsplash.com/photo-1516383274235-5f42d6c6426d",
            "architectureDiagramAlt": "Data visualization architecture showing real-time data pipeline from sources to dashboard components",
            "architectureDetails": [
                {
                    "component": "Data Ingestion",
                    "description": "Real-time data streaming from multiple sources via WebSocket connections"
                },
                {
                    "component": "Visualization Engine",
                    "description": "D3.js-powered custom chart rendering with interactive capabilities"
                },
                {
                    "component": "State Management",
                    "description": "Zustand-based state management for dashboard configuration and data"
                },
                {
                    "component": "Export Service",
                    "description": "Server-side rendering for PDF/Excel export generation"
                }
            ],
            "codeSnippets": [
                {
                    "title": "Real-time Data Hook",
                    "language": "typescript",
                    "code": "const useRealTimeData = (endpoint: string) => {\n    const [data, setData] = useState<DataPoint[]>([]);\n    const [isConnected, setIsConnected] = useState(false);\n    \n    useEffect(() => {\n        const ws = new WebSocket(`ws://localhost:8080/${endpoint}`);\n        \n        ws.onopen = () => setIsConnected(true);\n        ws.onmessage = (event) => {\n            const newData = JSON.parse(event.data);\n            setData(prev => [...prev.slice(-999), newData]);\n        };\n        \n        return () => ws.close();\n    }, [endpoint]);\n    \n    return { data, isConnected };\n};",
                    "description": "Custom React hook for real-time data streaming via WebSocket"
                }
            ],
            "businessImpact": [
                {
                    "title": "Decision Speed",
                    "description": "50% faster decision-making through real-time insights"
                },
                {
                    "title": "Data Accessibility",
                    "description": "Democratized data access across all organizational levels"
                },
                {
                    "title": "Operational Visibility",
                    "description": "Complete visibility into business operations and performance"
                }
            ]
        },
        {
            "id": 5,
            "slug": "microservices",
            "title": "E-commerce Microservices",
            "category": "E-commerce",
            "type": "Backend API",
            "status": "Live",
            "rating": 4.9,
            "image": "https://images.unsplash.com/photo-1577385079498-710ba72c9c3d",
            "imageAlt": "Modern e-commerce backend infrastructure with server racks and network equipment in data center",
            "description": "Scalable microservices architecture for e-commerce platform handling high-volume transactions with advanced inventory management and order processing.",
            "fullDescription": "E-commerce Microservices platform is a comprehensive backend solution designed to handle high-volume e-commerce operations. The system is built using microservices architecture with independent services for user management, product catalog, inventory, orders, payments, and notifications.\n\nThe platform handles over 10,000 concurrent users and processes thousands of orders daily with 99.9% uptime. It features advanced inventory management, real-time stock updates, and automated order fulfillment workflows.",
            "technologies": [
                "Java",
                "Spring Boot",
                "PostgreSQL",
                "Apache Kafka",
                "Redis",
                "Docker",
                "Kubernetes",
                "Elasticsearch"
            ],
            "demoUrl": None,
            "githubUrl": "https://github.com/abrs7",
            "metrics": [
                {
                    "value": "10K+",
                    "label": "Concurrent Users"
                },
                {
                    "value": "99.9%",
                    "label": "Uptime"
                },
                {
                    "value": "1000+",
                    "label": "Orders/Day"
                }
            ],
            "detailedMetrics": [
                {
                    "value": "10K+",
                    "label": "Concurrent Users",
                    "description": "High-traffic handling capability"
                },
                {
                    "value": "99.9%",
                    "label": "System Uptime",
                    "description": "Reliable service availability"
                },
                {
                    "value": "1000+",
                    "label": "Daily Orders",
                    "description": "High-volume order processing"
                },
                {
                    "value": "200ms",
                    "label": "API Response Time",
                    "description": "Fast service responses"
                },
                {
                    "value": "12",
                    "label": "Microservices",
                    "description": "Modular architecture design"
                },
                {
                    "value": "50K+",
                    "label": "Products Managed",
                    "description": "Large catalog support"
                }
            ],
            "features": [
                {
                    "title": "Service Mesh",
                    "description": "Istio-based service mesh for secure inter-service communication"
                },
                {
                    "title": "Event-Driven Architecture",
                    "description": "Apache Kafka for asynchronous event processing and data streaming"
                },
                {
                    "title": "Auto-Scaling",
                    "description": "Kubernetes HPA for automatic scaling based on traffic patterns"
                },
                {
                    "title": "Circuit Breaker",
                    "description": "Resilience patterns for fault tolerance and graceful degradation"
                }
            ],
            "architectureDiagram": "https://images.unsplash.com/photo-1729338669269-7b11843187f1",
            "architectureDiagramAlt": "Microservices architecture diagram showing interconnected services, databases, and message queues",
            "architectureDetails": [
                {
                    "component": "API Gateway",
                    "description": "Central entry point for all client requests with authentication and routing"
                },
                {
                    "component": "Service Registry",
                    "description": "Eureka-based service discovery for dynamic service registration"
                },
                {
                    "component": "Message Broker",
                    "description": "Apache Kafka for event streaming and asynchronous communication"
                },
                {
                    "component": "Monitoring Stack",
                    "description": "Prometheus and Grafana for comprehensive system monitoring"
                }
            ],
            "codeSnippets": [
                {
                    "title": "Order Service Implementation",
                    "language": "java",
                    "code": "@RestController\n@RequestMapping(\"/api/orders\")\npublic class OrderController {\n    \n    @Autowired\n    private OrderService orderService;\n    \n    @PostMapping\n    public ResponseEntity<OrderResponse> createOrder(@RequestBody OrderRequest request) {\n        try {\n            Order order = orderService.processOrder(request);\n            return ResponseEntity.ok(new OrderResponse(order));\n        } catch (InsufficientInventoryException e) {\n            return ResponseEntity.badRequest().body(new ErrorResponse(e.getMessage()));\n        }\n    }\n}",
                    "description": "Order processing endpoint with inventory validation and error handling"
                }
            ],
            "businessImpact": [
                {
                    "title": "Scalability",
                    "description": "Platform scales to handle 10x traffic increases during peak seasons"
                },
                {
                    "title": "Reliability",
                    "description": "99.9% uptime ensuring continuous business operations"
                },
                {
                    "title": "Performance",
                    "description": "Sub-200ms API response times improving user experience"
                }
            ]
        }
    ],
    "work_experiences": [
        {
            "id": 1,
            "period": "Jan 2025 – Present",
            "role": "Specialist – M-PESA Digital Channel Developer",
            "company": "Safaricom Ethiopia",
            "companyLogo": "https://res.cloudinary.com/dril6qcv0/image/upload/v1762084656/Mpesa_a8hahk.jpg",
            "companyLogoAlt": "Safaricom Ethiopia M-PESA digital fintech channel",
            "location": "Addis Ababa, Ethiopia",
            "type": "Full-time",
            "description": "Owning Java/Spring Boot backend services powering the M-PESA super app for 1M+ active users across back-office, push notifications, mini-app integrations, and real-time analytics.",
            "achievements": [
                "Own Java/Spring Boot backend services behind the M-PESA super app serving 1M+ active users",
                "Operate the push-notification infrastructure delivering transactional and engagement messages",
                "Build and integrate mini-app backends (including uShop) enabling in-app payments and remittance journeys",
                "Maintain the event-driven analytics pipeline on Apache Kafka and PostgreSQL for product and business reporting",
                "Implemented GraphQL APIs and database query optimizations improving platform response times",
                "Leading design of a cross-app event-tracking and failure-attribution platform for native (Kotlin, Flutter) apps and JS mini-apps with offline-first SDK, Firebase Crashlytics, Keycloak dashboards, and multi-channel alerting",
            ],
            "technologies": [
                "Java",
                "Spring Boot",
                "Apache Kafka",
                "PostgreSQL",
                "GraphQL",
                "Redis",
                "Keycloak",
                "Docker",
                "Kubernetes",
            ],
            "icon": "Smartphone",
            "badgeBgClass": "bg-primary",
            "industries": ["fintech", "enterprise"],
            "techGroups": ["java", "database", "cloud", "javascript"],
            "impactLevels": ["high", "optimization"],
            "projects": [
                {
                    "name": "M-PESA Super App & Mini-App Backends",
                    "impact": "1M+ active users",
                    "description": "Core Java/Spring Boot services, push notifications, and uShop partner mini-app backends",
                },
                {
                    "name": "Cross-App Telemetry & Failure Attribution",
                    "impact": "Real-time alerting",
                    "description": "Offline-first event SDK and Kafka/PostgreSQL pipeline with automated failure routing",
                },
            ],
        },
        {
            "id": 2,
            "period": "Sep 2024 – Sep 2025",
            "role": "Control-M Engineer",
            "company": "Global Atlantic Financial Group",
            "companyLogo": "https://res.cloudinary.com/dril6qcv0/image/upload/v1762084656/GAFG_vzf2vi.png",
            "companyLogoAlt": "Global Atlantic Financial Group automation and enterprise batch platform",
            "location": "Remote (US Financial Services)",
            "type": "Contract (concurrent)",
            "description": "Part-time remote contract running alongside my primary role: enterprise batch orchestration and cloud job automation for critical US financial services workloads.",
            "achievements": [
                "Automated 65+ batch jobs with Control-M orchestration, cutting manual intervention by 80%",
                "Integrated workflows with AWS Batch for scalable, cost-aware cloud job processing",
                "Strengthened monitoring and alerting to sustain 99.9% uptime on critical financial batch processes",
            ],
            "technologies": ["Control-M", "AWS Batch", "AWS CloudWatch", "Python", "CI/CD"],
            "icon": "Building2",
            "badgeBgClass": "bg-accent",
            "industries": ["fintech", "enterprise"],
            "techGroups": ["cloud", "python"],
            "impactLevels": ["high", "optimization"],
            "projects": [
                {
                    "name": "Enterprise Batch Automation Suite",
                    "impact": "65+ automated jobs",
                    "description": "End-to-end orchestration of financial settlement and reporting batch schedules",
                },
                {
                    "name": "AWS Batch & Monitoring Integration",
                    "impact": "99.9% uptime",
                    "description": "Cloud-native execution pipeline with real-time SLA monitoring and alerting",
                },
            ],
        },
        {
            "id": 3,
            "period": "Sep 2023 – Oct 2024",
            "role": "Backend Developer",
            "company": "Purpose Black Ethiopia",
            "companyLogo": "",
            "companyLogoAlt": "Multi-vendor e-commerce platform engineering workspace",
            "location": "Addis Ababa, Ethiopia",
            "type": "Full-time",
            "description": "Architected and scaled multi-vendor e-commerce backend systems and DevOps pipelines (including Kegeberew E-commerce).",
            "achievements": [
                "Built a multi-vendor e-commerce platform (Python/Django) serving 75K+ active users and a 5K+ product catalog",
                "Cut API response times by 35% through database indexing, query optimization, and Redis caching",
                "Integrated multiple payment gateways, raising transaction success rate by 25%",
                "Introduced Docker and GitHub Actions CI/CD on AWS (EC2, S3, RDS), cutting deployment time from 2 hours to 15 minutes",
            ],
            "technologies": [
                "Python",
                "Django",
                "PostgreSQL",
                "Redis",
                "Docker",
                "AWS",
                "GitHub Actions",
            ],
            "icon": "ShoppingBag",
            "badgeBgClass": "bg-trust-builder",
            "industries": ["ecommerce", "enterprise"],
            "techGroups": ["python", "database", "cloud"],
            "impactLevels": ["high", "optimization"],
            "projects": [
                {
                    "name": "Kegeberew Multi-Vendor E-Commerce",
                    "impact": "75K+ active users",
                    "description": "Multi-vendor marketplace backend managing 5K+ products and multi-gateway payments",
                },
                {
                    "name": "CI/CD & Cloud Infrastructure Modernization",
                    "impact": "2h → 15m deploys",
                    "description": "Containerized deployments and automated release workflows on AWS",
                },
            ],
        },
        {
            "id": 4,
            "period": "May 2023 – Nov 2023",
            "role": "Software Engineer",
            "company": "ArifPay Financial Technology",
            "companyLogo": "",
            "companyLogoAlt": "Fintech workspace representing ArifPay Financial Technology",
            "location": "Addis Ababa, Ethiopia",
            "type": "Full-time",
            "description": "Developed payment monitoring APIs, real-time analytics dashboards, and predictive forecasting models across payment channels.",
            "achievements": [
                "Engineered a multi-channel transaction-monitoring system with real-time analytics dashboard",
                "Built REST APIs handling 15K+ requests/day at 99.5% uptime",
                "Delivered a forecasting model achieving 87% accuracy for volume and regional distribution",
            ],
            "technologies": ["Python", "REST APIs", "PostgreSQL", "Machine Learning", "Analytics"],
            "icon": "CreditCard",
            "badgeBgClass": "bg-warning",
            "industries": ["fintech"],
            "techGroups": ["python", "database"],
            "impactLevels": ["medium", "optimization"],
            "projects": [
                {
                    "name": "Multi-Channel Transaction Monitor",
                    "impact": "15K+ req/day",
                    "description": "Real-time API and analytics dashboard tracking multi-channel payment reliability",
                },
                {
                    "name": "Transaction Volume Forecaster",
                    "impact": "87% accuracy",
                    "description": "Predictive modeling service for payment traffic forecasting and anomaly awareness",
                },
            ],
        },
        {
            "id": 5,
            "period": "Feb 2023 – Sep 2023",
            "role": "Software Engineer",
            "company": "BlackRock Consultancy",
            "companyLogo": "",
            "companyLogoAlt": "Modern consultancy office workspace",
            "location": "Addis Ababa, Ethiopia",
            "type": "Full-time",
            "description": "Built scalable educational management web platforms with role-based security and performance tuning.",
            "achievements": [
                "Built a Node.js / MongoDB student-management platform for 2K+ students",
                "Reduced page load times by 40% through backend and query optimizations",
                "Implemented role-based access control and authentication for students, instructors, and admins",
            ],
            "technologies": ["Node.js", "MongoDB", "JavaScript", "REST APIs", "RBAC"],
            "icon": "Code",
            "badgeBgClass": "bg-primary",
            "industries": ["enterprise"],
            "techGroups": ["javascript", "database"],
            "impactLevels": ["medium", "optimization"],
            "projects": [
                {
                    "name": "Student Management Platform",
                    "impact": "2K+ students",
                    "description": "End-to-end academic management portal with RBAC and 40% faster page loads",
                }
            ],
        },
        {
            "id": 6,
            "period": "Jun 2021 – Jan 2023",
            "role": "ML Intern & Web Developer",
            "company": "iCog Labs · BirLuz ICT Solutions",
            "companyLogo": "",
            "companyLogoAlt": "AI research and web engineering environment",
            "location": "Addis Ababa, Ethiopia",
            "type": "Internship & Full-time",
            "description": "Early engineering roles spanning applied deep learning research and full-stack web delivery for diverse client industries.",
            "achievements": [
                "Built a CNN-based medical-imaging classifier achieving 92% validation accuracy at iCog Labs",
                "Shipped 10+ client websites including a telemedicine platform at BirLuz ICT Solutions",
            ],
            "technologies": [
                "Python",
                "Deep Learning (CNN)",
                "JavaScript",
                "HTML/CSS",
                "Web Development",
            ],
            "icon": "Rocket",
            "badgeBgClass": "bg-accent",
            "industries": ["enterprise", "ecommerce"],
            "techGroups": ["python", "javascript"],
            "impactLevels": ["medium"],
            "projects": [
                {
                    "name": "Medical Imaging CNN Classifier",
                    "impact": "92% val accuracy",
                    "description": "Deep learning classification pipeline built during AI research internship at iCog Labs",
                },
                {
                    "name": "Telemedicine & Client Web Suite",
                    "impact": "10+ sites shipped",
                    "description": "Production web portals and healthcare booking workflows for local businesses",
                },
            ],
        },
    ],
    "education": [
        {
            "id": 1,
            "degree": "B.Sc. in Computer Engineering",
            "institution": "Debre Markos University",
            "location": "Debre Markos, Ethiopia",
            "period": "2018 – 2023",
            "description": "Comprehensive engineering curriculum grounded in software architecture, algorithms, operating systems, computer networks, and database systems.",
            "coursework": [
                "Data Structures & Algorithms",
                "Database Management Systems",
                "Software Engineering & Architecture",
                "Computer Networks",
                "Operating Systems",
                "Distributed & Web Systems",
            ],
            "highlights": [
                "Built strong foundations in systems programming and object-oriented design",
                "Applied machine learning and backend development to real-world engineering projects",
                "Mentored peers in algorithmic problem-solving and software engineering",
            ],
            "logo": "https://res.cloudinary.com/dril6qcv0/image/upload/v1762088650/DMU_qewu5n.png",
            "logoAlt": "Debre Markos University emblem",
        }
    ],
    "certificates": [
        {
            "id": 1,
            "name": "Data Structures & Algorithms Instructor",
            "issuer": "A2SV (Africa to Silicon Valley)",
            "type": "Community & Mentorship",
            "icon": "Users",
            "description": "Instructed and mentored aspiring African software engineers in competitive programming, data structures, algorithms, and technical interview readiness.",
            "skills": [
                "Algorithms",
                "Data Structures",
                "Problem Solving",
                "Technical Mentorship",
            ],
        },
        {
            "id": 2,
            "name": "Object-Oriented Design",
            "issuer": "Specialization Certificate",
            "type": "Certification",
            "icon": "Layers",
            "description": "Focused on clean object-oriented architecture, SOLID principles, design patterns, and maintainable enterprise software design.",
            "skills": ["OOP", "Design Patterns", "SOLID Principles", "System Design"],
        },
        {
            "id": 3,
            "name": "Neural Networks & Deep Learning",
            "issuer": "Specialization Certificate",
            "type": "Certification",
            "icon": "Brain",
            "description": "Deep learning fundamentals, neural network optimization, and convolutional architectures applied to practical classification and forecasting tasks.",
            "skills": ["Deep Learning", "Neural Networks", "CNNs", "Model Evaluation"],
        },
        {
            "id": 4,
            "name": "Python for Data Science, AI & Development",
            "issuer": "Specialization Certificate",
            "type": "Certification",
            "icon": "Code2",
            "description": "Applied Python engineering for data pipelines, APIs, analytical workflows, and AI-enabled backend services.",
            "skills": ["Python", "Data Pipelines", "APIs", "Applied AI"],
        },
    ],
    "recommendations": [
        {
            "id": 1,
            "name": "Bemnet Zenabu",
            "initials": "BZ",
            "role": "Co-Founder at Clearvia",
            "relationship": "Managed Abraham directly",
            "date": "October 24, 2024",
            "paragraphs": [
                "I'm excited to recommend Abrham, an incredibly skilled Django backend developer with whom I had the pleasure of working on a multi-vendor e-commerce platform. His expertise in Django and backend development made a significant impact on the project.",
                "Abrham's technical skills are top-notch, and he approached challenges with a proactive and solutions-oriented mindset. He played a crucial role in designing a robust architecture that allowed for smooth transactions and a seamless user experience across multiple vendors. His attention to detail and commitment to writing clean, efficient code truly set him apart.",
                "What I appreciate most about Abrham is his collaborative spirit. He communicates effectively, always willing to share insights and support team members. His positive attitude and ability to adapt to changing requirements created a great working environment for everyone involved.",
                "I highly recommend Abrham for any backend development projects. His talent, professionalism, and dedication will undoubtedly contribute to the success of any team he joins.",
            ],
        },
        {
            "id": 2,
            "name": "Yonatan T. Fikadu",
            "initials": "YF",
            "role": "Product Manager | Business Analyst | Technical Product Owner",
            "relationship": "Managed Abraham directly • Fintech & Agile Product Development",
            "date": "August 30, 2024",
            "paragraphs": [
                "I had the pleasure of managing Abraham Asrat as a Backend Developer and he was outstanding. His expertise in Python Django, Automation, and machine learning brought remarkable improvements to our e-commerce platform, job portal, and learning management system. Abraham Asrat is not only technically skilled but also a great team player with a positive attitude. His innovative solutions and collaborative spirit made a real difference in our projects.",
                "I highly recommend Abraham Asrat for any role requiring top-notch backend development skills.",
            ],
        },
    ],
}
