import type { CollectionSlug, GlobalSlug, Payload } from 'payload'

/**
 * Auto-generated Payload v3 Local API Seed Snapshot
 * Generated at   : 2026-12-01T16:50:10.137Z
 * Anonymized PII : true
 * Total Records  : 34
 *
 * Usage:
 *   import { seedDatabaseSnapshot } from '@/seed/generated/20261201_164958_live_content_seed'
 *   await seedDatabaseSnapshot(payload)
 */

type SeedSnapshotBundle = {
  collections: Array<{
    slug: string
    upsertKey: 'slug' | 'email' | 'title' | 'name' | null
    items: Array<{
      data: Record<string, unknown>
      mediaRefs: Record<string, string>
    }>
  }>
  globals: Array<{
    slug: string
    data: Record<string, unknown>
    mediaRefs: Record<string, string>
  }>
}

const SNAPSHOT_DATA: SeedSnapshotBundle = {
  "collections": [
    {
      "slug": "roles",
      "upsertKey": "name",
      "items": [
        {
          "data": {
            "name": "Editor",
            "isDefault": true,
            "description": "Manages the site content: edits every collection and global, moves documents to the trash and restores them. Sees the traffic and deployment widgets.",
            "fullAccess": false,
            "system": false,
            "levels": {
              "articles": "edit",
              "projects": "edit",
              "media": "edit",
              "forms": "none",
              "formSubmissions": "none",
              "about": "edit",
              "experiences": "edit",
              "educations": "edit",
              "certificates": "edit",
              "services": "edit",
              "skills": "edit",
              "redirects": "none",
              "header": "edit",
              "siteSettings": "none",
              "navigation": "none",
              "footer": "edit",
              "customCode": "none"
            },
            "capabilities": {
              "viewAnalytics": true,
              "viewDeployments": true,
              "viewAuditLog": false,
              "manageJobs": false,
              "viewSystem": false,
              "manageDatabase": false,
              "manageInbox": false,
              "useDeveloperTools": false,
              "manageCustomCode": false,
              "useTerminal": false
            },
            "members": {
              "docs": [],
              "hasNextPage": false
            }
          },
          "mediaRefs": {}
        },
        {
          "data": {
            "name": "Administrator",
            "isDefault": false,
            "description": "Full access: every collection and global, every tool, and the people and roles of this admin. Built in: it cannot be deleted or lose full access.",
            "fullAccess": true,
            "system": true,
            "levels": {
              "articles": "none",
              "projects": "none",
              "media": "none",
              "forms": "none",
              "formSubmissions": "none",
              "about": "none",
              "experiences": "none",
              "educations": "none",
              "certificates": "none",
              "services": "none",
              "skills": "none",
              "redirects": "none",
              "header": "none",
              "siteSettings": "none",
              "navigation": "none",
              "footer": "none",
              "customCode": "none"
            },
            "capabilities": {
              "viewAnalytics": false,
              "viewDeployments": false,
              "viewAuditLog": false,
              "manageJobs": false,
              "viewSystem": false,
              "manageDatabase": false,
              "manageInbox": false,
              "useDeveloperTools": false,
              "manageCustomCode": false,
              "useTerminal": false
            },
            "members": {
              "docs": [
                1
              ],
              "hasNextPage": false
            }
          },
          "mediaRefs": {}
        }
      ]
    },
    {
      "slug": "skills",
      "upsertKey": null,
      "items": [
        {
          "data": {
            "_order": "a0",
            "label": "Laravel, Symfony",
            "group": "backend",
            "value": 65,
            "color": "info",
            "relatedProjects": {
              "docs": [],
              "hasNextPage": false
            },
            "deletedAt": null
          },
          "mediaRefs": {}
        },
        {
          "data": {
            "_order": "a1",
            "label": "React, Next.js, Vue.js",
            "group": "frontend",
            "value": 75,
            "color": "info",
            "relatedProjects": {
              "docs": [],
              "hasNextPage": false
            },
            "deletedAt": null
          },
          "mediaRefs": {}
        },
        {
          "data": {
            "_order": "a2",
            "label": "NodeJS, Express",
            "group": "backend",
            "value": 65,
            "color": "danger",
            "relatedProjects": {
              "docs": [],
              "hasNextPage": false
            },
            "deletedAt": null
          },
          "mediaRefs": {}
        },
        {
          "data": {
            "_order": "a3",
            "label": "PHP, MySQL, OOP",
            "group": "frontend",
            "value": 90,
            "color": "primary",
            "relatedProjects": {
              "docs": [
                43
              ],
              "hasNextPage": false
            },
            "deletedAt": null
          },
          "mediaRefs": {}
        },
        {
          "data": {
            "_order": "a4",
            "label": "HTML, CSS, Bootstrap",
            "group": "frontend",
            "value": 95,
            "color": "success",
            "relatedProjects": {
              "docs": [
                43
              ],
              "hasNextPage": false
            },
            "deletedAt": null
          },
          "mediaRefs": {}
        },
        {
          "data": {
            "_order": "a5",
            "label": "JavaScript, TypeScript",
            "group": "backend",
            "value": 80,
            "color": "warning",
            "relatedProjects": {
              "docs": [
                43
              ],
              "hasNextPage": false
            },
            "deletedAt": null
          },
          "mediaRefs": {}
        }
      ]
    },
    {
      "slug": "articles",
      "upsertKey": "slug",
      "items": [
        {
          "data": {
            "title": "Full-Stack Geliştiriciler İçin DevOps: Temel Kavramlar ve Pratikler İçin Yol Haritası",
            "excerpt": "Günümüz yazılım geliştirme dünyas��nda DevOps, artık bir seçenek değil, bir gereklilik haline geldi. Tam yığın (full-stack) geliştiriciler için DevOps",
            "primaryMedia": {
              "mode": "single",
              "source": "upload",
              "media": null,
              "imageUrl": null,
              "alt": null,
              "urlMeta": null
            },
            "detailMedia": {
              "mode": "single",
              "galleryLayout": "carousel",
              "items": []
            },
            "mediaMode": "single",
            "mediaSource": "upload",
            "image": null,
            "imageUrl": "/images/articles/1735708966846.webp",
            "imageAlt": null,
            "imageUrlMeta": null,
            "galleryLayout": "carousel",
            "gallery": [],
            "content": null,
            "description": "Mastering the DevOps Syllabus for Full-Stack Web Developers in 2025 🚀 \n\nAs a Full-Stack Web Developer, integrating DevOps practices into your workflow is a Game Changer . Here’s an optimized DevOps syllabus designed specifically for web developers to enhance their skill set and maximize impact. \n\n🌟 Introduction to DevOps for Web Development \n\n👉 Why it matters: Learn the principles of DevOps, its impact on software delivery, and how it bridges development and operations for seamless workflows.\n\n🛠 Version Control Systems ( VCS )\n\n🔑 Key takeaway: Master tools like Git and GitHub to track changes, collaborate, and manage repositories effectively in your web projects.\n\n🚀 Continuous Integration (CI) for Web Projects.\n\n⚙️ Efficiency boost: Automate code integration with tools like GitHub Actions, Jenkins, or Travis CI, reducing manual errors and speeding up workflows.\n\n✅ Continuous Delivery (CD) & Deployment Pipelines.\n\n💡 Focus: Build pipelines to automate deployment to production or staging environments with Circle CI, Azure DevOps, or similar tools.\n\n📦 Containerization for Full-Stack Applications.\n\n🌐 Simplify deployment: Use Docker to containerize front-end and back-end apps for portability and reliability.\n\n⚖️ Orchestration with Kubernetes .\n\n📈 Scale smarter: Manage and scale containerized applications using Kubernetes, an essential skill for handling modern web apps.\n\n📜 Infrastructure As Code ( IaC ).\n\n💻 Automate everything: Learn Terraform or AWS Cloud Formation to provision infrastructure as code, reducing manual configuration errors.\n\n📊 Monitoring and Logging for WebApps.\n🛡 Stay proactive: Implement tools like Prometheus, Grafana, and ELK Stack to monitor application performance and log insights.\n\n🧪 Automated Testing in DevOps.\n\n🚀 Test smarter: Integrate tools like Jest, Selenium, or PHPUnit into your CI/CD pipeline to ensure robust web applications.\n\n☁️ CloudServices for Full-Stack Developers.\n\n☁️ Go global: Master AWS, Azure, or GoogleCloud for deploying scalable web apps and leveraging services like S3 and Lambda.\n\n🔒 DevSecOps : Secure Development Practices.\n\n🛡 Stay safe: Integrate security tools like Snyk and OWASP ZAP to find and fix vulnerabilities early in the pipeline.\n\n⚡ Caching & CDNManagement.\n\n📦 Boost speed: Implement caching strategies and integrate CDN s like CloudFlare to ensure fast and reliable content delivery.\n\nWhy DevOps Is a Must for Full-Stack Web Developers ?\nAdopting DevOps practices transforms how you build, deploy, and maintain web applications. It enables you to deliver scalable, secure, and high-performing solutions. ",
            "link": "https://www.linkedin.com/pulse/full-stack-geli%25C5%259Ftiriciler-i%25C3%25A7in-devops-temel-kavramlar-amir-vtarikhi-xmndf",
            "meta": {
              "title": null,
              "description": null,
              "image": null,
              "canonicalUrl": null,
              "keywords": null,
              "ogTitle": null,
              "twitterCard": null,
              "ogDescription": null,
              "noIndex": false,
              "noFollow": false
            },
            "slug": "full-stack-gelistiriciler-icin-devops",
            "featured": true,
            "category": "articles",
            "publishedAt": "2025-02-02T12:00:00.000Z",
            "readTime": 2,
            "deletedAt": null,
            "_status": "published"
          },
          "mediaRefs": {}
        },
        {
          "data": {
            "title": "The Best Code Editors: A Comprehensive Guide",
            "excerpt": "In the ever-evolving world of software development, choosing the right code editor can significantly enhance productivity and streamline the coding process.",
            "primaryMedia": {
              "mode": "single",
              "source": "upload",
              "media": null,
              "imageUrl": null,
              "alt": null,
              "urlMeta": null
            },
            "detailMedia": {
              "mode": "single",
              "galleryLayout": "carousel",
              "items": []
            },
            "mediaMode": "single",
            "mediaSource": "upload",
            "image": null,
            "imageUrl": "/images/articles/1736912634143.webp",
            "imageAlt": null,
            "imageUrlMeta": null,
            "galleryLayout": "carousel",
            "gallery": [],
            "content": null,
            "description": "Mastering the DevOps Syllabus for Full-Stack Web Developers in 2025 🚀 \n\nAs a Full-Stack Web Developer, integrating DevOps practices into your workflow is a Game Changer . Here’s an optimized DevOps syllabus designed specifically for web developers to enhance their skill set and maximize impact. \n\n🌟 Introduction to DevOps for Web Development \n\n👉 Why it matters: Learn the principles of DevOps, its impact on software delivery, and how it bridges development and operations for seamless workflows.\n\n🛠 Version Control Systems ( VCS )\n\n🔑 Key takeaway: Master tools like Git and GitHub to track changes, collaborate, and manage repositories effectively in your web projects.\n\n🚀 Continuous Integration (CI) for Web Projects.\n\n⚙️ Efficiency boost: Automate code integration with tools like GitHub Actions, Jenkins, or Travis CI, reducing manual errors and speeding up workflows.\n\n✅ Continuous Delivery (CD) & Deployment Pipelines.\n\n💡 Focus: Build pipelines to automate deployment to production or staging environments with Circle CI, Azure DevOps, or similar tools.\n\n📦 Containerization for Full-Stack Applications.\n\n🌐 Simplify deployment: Use Docker to containerize front-end and back-end apps for portability and reliability.\n\n⚖️ Orchestration with Kubernetes .\n\n📈 Scale smarter: Manage and scale containerized applications using Kubernetes, an essential skill for handling modern web apps.\n\n📜 Infrastructure As Code ( IaC ).\n\n💻 Automate everything: Learn Terraform or AWS Cloud Formation to provision infrastructure as code, reducing manual configuration errors.\n\n📊 Monitoring and Logging for WebApps.\n🛡 Stay proactive: Implement tools like Prometheus, Grafana, and ELK Stack to monitor application performance and log insights.\n\n🧪 Automated Testing in DevOps.\n\n🚀 Test smarter: Integrate tools like Jest, Selenium, or PHPUnit into your CI/CD pipeline to ensure robust web applications.\n\n☁️ CloudServices for Full-Stack Developers.\n\n☁️ Go global: Master AWS, Azure, or GoogleCloud for deploying scalable web apps and leveraging services like S3 and Lambda.\n\n🔒 DevSecOps : Secure Development Practices.\n\n🛡 Stay safe: Integrate security tools like Snyk and OWASP ZAP to find and fix vulnerabilities early in the pipeline.\n\n⚡ Caching & CDNManagement.\n\n📦 Boost speed: Implement caching strategies and integrate CDN s like CloudFlare to ensure fast and reliable content delivery.\n\nWhy DevOps Is a Must for Full-Stack Web Developers ?\nAdopting DevOps practices transforms how you build, deploy, and maintain web applications. It enables you to deliver scalable, secure, and high-performing solutions. ",
            "link": "https://www.linkedin.com/pulse/best-code-editors-comprehensive-guide-amir-vtarikhi-o9jmf",
            "meta": {
              "title": null,
              "description": null,
              "image": null,
              "canonicalUrl": null,
              "keywords": null,
              "ogTitle": null,
              "twitterCard": null,
              "ogDescription": null,
              "noIndex": false,
              "noFollow": false
            },
            "slug": "best-code-editors",
            "featured": true,
            "category": "articles",
            "publishedAt": "2025-01-15T12:00:00.000Z",
            "readTime": 2,
            "deletedAt": null,
            "_status": "published"
          },
          "mediaRefs": {}
        },
        {
          "data": {
            "title": "Essential DevOps Toolchains for Every Syllabus: Modern Software Development",
            "excerpt": "Software development and IT operations are such a fast time so much changes are happening, so DevOps toolchains have been widely employed to automate",
            "primaryMedia": {
              "mode": "single",
              "source": "upload",
              "media": null,
              "imageUrl": null,
              "alt": null,
              "urlMeta": null
            },
            "detailMedia": {
              "mode": "single",
              "galleryLayout": "carousel",
              "items": []
            },
            "mediaMode": "single",
            "mediaSource": "upload",
            "image": null,
            "imageUrl": "/images/articles/1736156534915.webp",
            "imageAlt": null,
            "imageUrlMeta": null,
            "galleryLayout": "carousel",
            "gallery": [],
            "content": {
              "root": {
                "type": "root",
                "format": "",
                "indent": 0,
                "version": 1,
                "children": [
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "Mastering the DevOps Syllabus for Full-Stack Web Developers in 2025 🚀 ",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "As a Full-Stack Web Developer, integrating DevOps practices into your workflow is a Game Changer . Here’s an optimized DevOps syllabus designed specifically for web developers to enhance their skill set and maximize impact. ",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "🌟 Introduction to DevOps for Web Development ",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "👉 Why it matters: Learn the principles of DevOps, its impact on software delivery, and how it bridges development and operations for seamless workflows.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "🛠 Version Control Systems ( VCS )",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "🔑 Key takeaway: Master tools like Git and GitHub to track changes, collaborate, and manage repositories effectively in your web projects.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "🚀 Continuous Integration (CI) for Web Projects.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "⚙️ Efficiency boost: Automate code integration with tools like GitHub Actions, Jenkins, or Travis CI, reducing manual errors and speeding up workflows.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "✅ Continuous Delivery (CD) & Deployment Pipelines.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "💡 Focus: Build pipelines to automate deployment to production or staging environments with Circle CI, Azure DevOps, or similar tools.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "📦 Containerization for Full-Stack Applications.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "🌐 Simplify deployment: Use Docker to containerize front-end and back-end apps for portability and reliability.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "⚖️ Orchestration with Kubernetes .",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "📈 Scale smarter: Manage and scale containerized applications using Kubernetes, an essential skill for handling modern web apps.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "📜 Infrastructure As Code ( IaC ).",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "💻 Automate everything: Learn Terraform or AWS Cloud Formation to provision infrastructure as code, reducing manual configuration errors.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "📊 Monitoring and Logging for WebApps.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "🛡 Stay proactive: Implement tools like Prometheus, Grafana, and ELK Stack to monitor application performance and log insights.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "🧪 Automated Testing in DevOps.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "🚀 Test smarter: Integrate tools like Jest, Selenium, or PHPUnit into your CI/CD pipeline to ensure robust web applications.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "☁️ CloudServices for Full-Stack Developers.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "☁️ Go global: Master AWS, Azure, or GoogleCloud for deploying scalable web apps and leveraging services like S3 and Lambda.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "🔒 DevSecOps : Secure Development Practices.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "🛡 Stay safe: Integrate security tools like Snyk and OWASP ZAP to find and fix vulnerabilities early in the pipeline.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "⚡ Caching & CDNManagement.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "📦 Boost speed: Implement caching strategies and integrate CDN s like CloudFlare to ensure fast and reliable content delivery.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "Why DevOps Is a Must for Full-Stack Web Developers ?",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "Adopting DevOps practices transforms how you build, deploy, and maintain web applications. It enables you to deliver scalable, secure, and high-performing solutions. ",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  }
                ],
                "direction": null
              }
            },
            "description": "",
            "link": "https://www.linkedin.com/pulse/essential-devops-toolchains-every-syllabus-modern-amir-vtarikhi-semaf",
            "meta": {
              "title": null,
              "description": null,
              "image": null,
              "canonicalUrl": null,
              "keywords": null,
              "ogTitle": null,
              "twitterCard": null,
              "ogDescription": null,
              "noIndex": false,
              "noFollow": false
            },
            "slug": "essential-devops-toolchains",
            "featured": true,
            "category": "articles",
            "publishedAt": "2025-01-06T12:00:00.000Z",
            "readTime": 2,
            "deletedAt": null,
            "_status": "published"
          },
          "mediaRefs": {}
        },
        {
          "data": {
            "title": "DevOps Syllabus You Need to Learn as a Full-Stack Developer",
            "excerpt": "In the rapidly evolving landscape of software development, the integration of DevOps practices is becoming increasingly essential for full-stack web developers.",
            "primaryMedia": {
              "mode": "single",
              "source": "url",
              "media": null,
              "imageUrl": "/images/articles/1735708966846.webp",
              "alt": "DevOps Syllabus You Need to Learn as a Full-Stack Developer",
              "urlMeta": {
                "src": "/images/articles/1735708966846.webp",
                "width": 400,
                "height": 224,
                "blurDataURL": "data:image/webp;base64,UklGRmwAAABXRUJQVlA4IGAAAACwAwCdASoUAAsAPt1apkyopSOiMAgBEBuJZQDE2B06qV7RstgEAAD+ufQODjyFPEoHPtjkTbh/NGLalPtot1oIsIOzmHTrA4SUkfHMNTC3JyihD9VTKR/W3jIUWhBwAAA="
              }
            },
            "detailMedia": {
              "mode": "none",
              "galleryLayout": "carousel",
              "items": [
                {
                  "id": "6ae41fc45343c6bbc588e002",
                  "source": "upload",
                  "media": null,
                  "imageUrl": null,
                  "caption": null,
                  "alt": null,
                  "urlMeta": null
                }
              ]
            },
            "mediaMode": "single",
            "mediaSource": "url",
            "image": null,
            "imageUrl": "/images/articles/1735708966846.webp",
            "imageAlt": null,
            "imageUrlMeta": {
              "src": "/images/articles/1735708966846.webp",
              "width": 400,
              "height": 224,
              "blurDataURL": "data:image/webp;base64,UklGRmwAAABXRUJQVlA4IGAAAACwAwCdASoUAAsAPt1apkyopSOiMAgBEBuJZQDE2B06qV7RstgEAAD+ufQODjyFPEoHPtjkTbh/NGLalPtot1oIsIOzmHTrA4SUkfHMNTC3JyihD9VTKR/W3jIUWhBwAAA="
            },
            "galleryLayout": "carousel",
            "gallery": [],
            "content": {
              "root": {
                "type": "root",
                "format": "",
                "indent": 0,
                "version": 1,
                "children": [
                  {
                    "tag": "h3",
                    "type": "heading",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "Mastering the DevOps Syllabus for Full-Stack Web Developers in 2027 🚀 ",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null
                  },
                  {
                    "type": "quote",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "As a Full-Stack Web Developer, integrating DevOps practices into your workflow is a Game Changer . Here’s an optimized DevOps syllabus designed specifically for web developers to enhance their skill set and maximize impact. ",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "tag": "h3",
                    "type": "heading",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "🌟 Introduction to DevOps for Web Development ",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "👉 Why it matters: Learn the principles of DevOps, its impact on software delivery, and how it bridges development and operations for seamless workflows.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "tag": "h4",
                    "type": "heading",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "🛠 Version Control Systems ( VCS )",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "🔑 Key takeaway: Master tools like Git and GitHub to track changes, collaborate, and manage repositories effectively in your web projects.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "tag": "h4",
                    "type": "heading",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "🚀 Continuous Integration (CI) for Web Projects",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "⚙️ Efficiency boost: Automate code integration with tools like GitHub Actions, Jenkins, or Travis CI, reducing manual errors and speeding up workflows.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "tag": "h4",
                    "type": "heading",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "✅ Continuous Delivery (CD) & Deployment Pipelines",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "💡 Focus: Build pipelines to automate deployment to production or staging environments with Circle CI, Azure DevOps, or similar tools.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "tag": "h4",
                    "type": "heading",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "📦 Containerization for Full-Stack Applications",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "🌐 Simplify deployment: Use Docker to containerize front-end and back-end apps for portability and reliability.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "tag": "h4",
                    "type": "heading",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "⚖️ Orchestration with Kubernetes",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "📈 Scale smarter: Manage and scale containerized applications using Kubernetes, an essential skill for handling modern web apps.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "tag": "h4",
                    "type": "heading",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "📜 Infrastructure As Code ( IaC )",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "💻 Automate everything: Learn Terraform or AWS Cloud Formation to provision infrastructure as code, reducing manual configuration errors.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "tag": "h4",
                    "type": "heading",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "📊 Monitoring and Logging for WebApps",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "🛡 Stay proactive: Implement tools like Prometheus, Grafana, and ELK Stack to monitor application performance and log insights.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "tag": "h4",
                    "type": "heading",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "🧪 Automated Testing in DevOps",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "🚀 Test smarter: Integrate tools like Jest, Selenium, or PHPUnit into your CI/CD pipeline to ensure robust web applications.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "tag": "h4",
                    "type": "heading",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "☁️ CloudServices for Full-Stack Developers",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "☁️ Go global: Master AWS, Azure, or GoogleCloud for deploying scalable web apps and leveraging services like S3 and Lambda.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "tag": "h4",
                    "type": "heading",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "🔒 DevSecOps : Secure Development Practices",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "🛡 Stay safe: Integrate security tools like Snyk and OWASP ZAP to find and fix vulnerabilities early in the pipeline.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "tag": "h4",
                    "type": "heading",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "⚡ Caching & CDN Management",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "📦 Boost speed: Implement caching strategies and integrate CDN s like CloudFlare to ensure fast and reliable content delivery.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  },
                  {
                    "tag": "h3",
                    "type": "heading",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "Why DevOps Is a Must for Full-Stack Web Developers ?",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null
                  },
                  {
                    "type": "quote",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "Adopting DevOps practices transforms how you build, deploy, and maintain web applications. It enables you to deliver scalable, secure, and high-performing solutions. ",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null
                  }
                ],
                "direction": null
              }
            },
            "description": "",
            "link": "",
            "meta": {
              "title": "DevOps Syllabus You Need to Learn as a Full-Stack Developer",
              "description": "In the rapidly evolving landscape of software development, the integration of DevOps practices is becoming increasingly essential",
              "image": 1,
              "canonicalUrl": null,
              "keywords": null,
              "ogTitle": null,
              "twitterCard": null,
              "ogDescription": null,
              "noIndex": false,
              "noFollow": false
            },
            "slug": "devops-syllabus-for-developers",
            "featured": true,
            "category": "articles",
            "publishedAt": "2025-01-01T12:00:00.000Z",
            "readTime": 2,
            "deletedAt": null,
            "_status": "published"
          },
          "mediaRefs": {}
        },
        {
          "data": {
            "title": "Most Used Laravel Packages: A Comprehensive Guide",
            "excerpt": "Laravel is a powerful PHP framework that provides developers with a robust set of tools to build web applications efficiently. One of the key strengths",
            "primaryMedia": {
              "mode": "single",
              "source": "upload",
              "media": null,
              "imageUrl": null,
              "alt": null,
              "urlMeta": null
            },
            "detailMedia": {
              "mode": "single",
              "galleryLayout": "carousel",
              "items": []
            },
            "mediaMode": "single",
            "mediaSource": "upload",
            "image": null,
            "imageUrl": "/images/articles/1735489434802.webp",
            "imageAlt": null,
            "imageUrlMeta": null,
            "galleryLayout": "carousel",
            "gallery": [],
            "content": null,
            "description": "Mastering the DevOps Syllabus for Full-Stack Web Developers in 2025 🚀 \n\nAs a Full-Stack Web Developer, integrating DevOps practices into your workflow is a Game Changer . Here’s an optimized DevOps syllabus designed specifically for web developers to enhance their skill set and maximize impact. \n\n🌟 Introduction to DevOps for Web Development \n\n👉 Why it matters: Learn the principles of DevOps, its impact on software delivery, and how it bridges development and operations for seamless workflows.\n\n🛠 Version Control Systems ( VCS )\n\n🔑 Key takeaway: Master tools like Git and GitHub to track changes, collaborate, and manage repositories effectively in your web projects.\n\n🚀 Continuous Integration (CI) for Web Projects.\n\n⚙️ Efficiency boost: Automate code integration with tools like GitHub Actions, Jenkins, or Travis CI, reducing manual errors and speeding up workflows.\n\n✅ Continuous Delivery (CD) & Deployment Pipelines.\n\n💡 Focus: Build pipelines to automate deployment to production or staging environments with Circle CI, Azure DevOps, or similar tools.\n\n📦 Containerization for Full-Stack Applications.\n\n🌐 Simplify deployment: Use Docker to containerize front-end and back-end apps for portability and reliability.\n\n⚖️ Orchestration with Kubernetes .\n\n📈 Scale smarter: Manage and scale containerized applications using Kubernetes, an essential skill for handling modern web apps.\n\n📜 Infrastructure As Code ( IaC ).\n\n💻 Automate everything: Learn Terraform or AWS Cloud Formation to provision infrastructure as code, reducing manual configuration errors.\n\n📊 Monitoring and Logging for WebApps.\n🛡 Stay proactive: Implement tools like Prometheus, Grafana, and ELK Stack to monitor application performance and log insights.\n\n🧪 Automated Testing in DevOps.\n\n🚀 Test smarter: Integrate tools like Jest, Selenium, or PHPUnit into your CI/CD pipeline to ensure robust web applications.\n\n☁️ CloudServices for Full-Stack Developers.\n\n☁️ Go global: Master AWS, Azure, or GoogleCloud for deploying scalable web apps and leveraging services like S3 and Lambda.\n\n🔒 DevSecOps : Secure Development Practices.\n\n🛡 Stay safe: Integrate security tools like Snyk and OWASP ZAP to find and fix vulnerabilities early in the pipeline.\n\n⚡ Caching & CDNManagement.\n\n📦 Boost speed: Implement caching strategies and integrate CDN s like CloudFlare to ensure fast and reliable content delivery.\n\nWhy DevOps Is a Must for Full-Stack Web Developers ?\nAdopting DevOps practices transforms how you build, deploy, and maintain web applications. It enables you to deliver scalable, secure, and high-performing solutions. ",
            "link": "https://www.linkedin.com/pulse/most-used-laravel-packages-comprehensive-guide-amir-vtarikhi-k9v3f",
            "meta": {
              "title": null,
              "description": null,
              "image": null,
              "canonicalUrl": null,
              "keywords": null,
              "ogTitle": null,
              "twitterCard": null,
              "ogDescription": null,
              "noIndex": false,
              "noFollow": false
            },
            "slug": "most-used-laravel-packages",
            "featured": true,
            "category": "articles",
            "publishedAt": "2024-12-30T12:00:00.000Z",
            "readTime": 2,
            "deletedAt": null,
            "_status": "published"
          },
          "mediaRefs": {}
        },
        {
          "data": {
            "title": "Becoming a full-stack developer",
            "excerpt": "Becoming a full-stack developer is an exciting and rewarding career path! A full-stack developer works on both the front-end (user interface) and back-end",
            "primaryMedia": {
              "mode": "single",
              "source": "upload",
              "media": null,
              "imageUrl": null,
              "alt": null,
              "urlMeta": null
            },
            "detailMedia": {
              "mode": "single",
              "galleryLayout": "carousel",
              "items": []
            },
            "mediaMode": "single",
            "mediaSource": "upload",
            "image": null,
            "imageUrl": "/images/articles/1733263816314.webp",
            "imageAlt": null,
            "imageUrlMeta": null,
            "galleryLayout": "carousel",
            "gallery": [],
            "content": null,
            "description": "Mastering the DevOps Syllabus for Full-Stack Web Developers in 2025 🚀 \n\nAs a Full-Stack Web Developer, integrating DevOps practices into your workflow is a Game Changer . Here’s an optimized DevOps syllabus designed specifically for web developers to enhance their skill set and maximize impact. \n\n🌟 Introduction to DevOps for Web Development \n\n👉 Why it matters: Learn the principles of DevOps, its impact on software delivery, and how it bridges development and operations for seamless workflows.\n\n🛠 Version Control Systems ( VCS )\n\n🔑 Key takeaway: Master tools like Git and GitHub to track changes, collaborate, and manage repositories effectively in your web projects.\n\n🚀 Continuous Integration (CI) for Web Projects.\n\n⚙️ Efficiency boost: Automate code integration with tools like GitHub Actions, Jenkins, or Travis CI, reducing manual errors and speeding up workflows.\n\n✅ Continuous Delivery (CD) & Deployment Pipelines.\n\n💡 Focus: Build pipelines to automate deployment to production or staging environments with Circle CI, Azure DevOps, or similar tools.\n\n📦 Containerization for Full-Stack Applications.\n\n🌐 Simplify deployment: Use Docker to containerize front-end and back-end apps for portability and reliability.\n\n⚖️ Orchestration with Kubernetes .\n\n📈 Scale smarter: Manage and scale containerized applications using Kubernetes, an essential skill for handling modern web apps.\n\n📜 Infrastructure As Code ( IaC ).\n\n💻 Automate everything: Learn Terraform or AWS Cloud Formation to provision infrastructure as code, reducing manual configuration errors.\n\n📊 Monitoring and Logging for WebApps.\n🛡 Stay proactive: Implement tools like Prometheus, Grafana, and ELK Stack to monitor application performance and log insights.\n\n🧪 Automated Testing in DevOps.\n\n🚀 Test smarter: Integrate tools like Jest, Selenium, or PHPUnit into your CI/CD pipeline to ensure robust web applications.\n\n☁️ CloudServices for Full-Stack Developers.\n\n☁️ Go global: Master AWS, Azure, or GoogleCloud for deploying scalable web apps and leveraging services like S3 and Lambda.\n\n🔒 DevSecOps : Secure Development Practices.\n\n🛡 Stay safe: Integrate security tools like Snyk and OWASP ZAP to find and fix vulnerabilities early in the pipeline.\n\n⚡ Caching & CDNManagement.\n\n📦 Boost speed: Implement caching strategies and integrate CDN s like CloudFlare to ensure fast and reliable content delivery.\n\nWhy DevOps Is a Must for Full-Stack Web Developers ?\nAdopting DevOps practices transforms how you build, deploy, and maintain web applications. It enables you to deliver scalable, secure, and high-performing solutions. ",
            "link": "https://www.linkedin.com/pulse/becoming-full-stack-developer-amir-vtarikhi-9nwif",
            "meta": {
              "title": null,
              "description": null,
              "image": null,
              "canonicalUrl": null,
              "keywords": null,
              "ogTitle": null,
              "twitterCard": null,
              "ogDescription": null,
              "noIndex": false,
              "noFollow": false
            },
            "slug": "becoming-a-full-stack-developer",
            "featured": true,
            "category": "articles",
            "publishedAt": "2024-12-04T12:00:00.000Z",
            "readTime": 2,
            "deletedAt": null,
            "_status": "published"
          },
          "mediaRefs": {}
        }
      ]
    },
    {
      "slug": "projects",
      "upsertKey": "slug",
      "items": [
        {
          "data": {
            "_order": "a0",
            "title": "Urun Sorgu Product Inquiry System",
            "excerpt": "Verifying the authenticity of the product by filling in the product barcode and information",
            "role": "Full-Stack Developer",
            "client": "Tiryaki İlaç LTD",
            "year": "2023",
            "primaryMedia": {
              "mode": "single",
              "source": "url",
              "media": null,
              "imageUrl": "/images/projects/UrumSorgu.webp",
              "alt": "Urun Sorgu Product Inquiry System",
              "urlMeta": {
                "src": "/images/projects/UrumSorgu.webp",
                "width": 1200,
                "height": 3895,
                "blurDataURL": "data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAACQAwCdASoGABQAPt1cp00opSOiMAgBEBuJZQATgAE0NKy2mJoAAPqddC5ywz4TVj/wpygwCkxLFNUhuGFVTAwft2z0mGKToFodLP9UOPuXR8nOuEM6rAAA"
              },
              "thumbnailUrl": "/images/projects/thumb/UrumSorgu.webp"
            },
            "detailMedia": {
              "mode": "none",
              "galleryLayout": "carousel",
              "items": []
            },
            "mediaMode": "single",
            "mediaSource": "upload",
            "image": null,
            "src": "/images/projects/UrumSorgu.webp",
            "imageAlt": "Urun Sorgu Product Inquiry System",
            "srcMeta": {
              "src": "/images/projects/UrumSorgu.webp",
              "width": 1200,
              "height": 3895,
              "blurDataURL": "data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAACQAwCdASoGABQAPt1cp00opSOiMAgBEBuJZQATgAE0NKy2mJoAAPqddC5ywz4TVj/wpygwCkxLFNUhuGFVTAwft2z0mGKToFodLP9UOPuXR8nOuEM6rAAA"
            },
            "galleryLayout": "carousel",
            "gallery": [],
            "placeHolder": "/images/projects/thumb/UrumSorgu.webp",
            "content": {
              "root": {
                "type": "root",
                "format": "",
                "indent": 0,
                "version": 1,
                "children": [
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "Verifying the authenticity of the product by filling in the product barcode and information",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  }
                ],
                "direction": null
              }
            },
            "url": "https://www.urunsorgu.com",
            "readMoreUrl": "https://github.com/eTarikhi/UrunSorgu",
            "meta": {
              "title": "Urun Sorgu Product Inquiry System | Amir v.Tarikhi Resume",
              "description": "Verifying the authenticity of the product by filling in the product barcode and information - Urun Sorgu",
              "image": null,
              "canonicalUrl": null,
              "keywords": null,
              "ogTitle": "Urun Sorgu Product Inquiry System",
              "twitterCard": "summary",
              "ogDescription": "Verifying the authenticity of the product by filling in the product barcode and information - Urun Sorgu",
              "noIndex": false,
              "noFollow": false
            },
            "slug": "urun-sorgu",
            "categories": [
              "front-end",
              "back-end"
            ],
            "relatedSkills": [
              22,
              23,
              24
            ],
            "techStack": [
              "MySQL",
              "PHP",
              "Java Script",
              "HTML",
              "CSS",
              "Bootstrap"
            ],
            "readTime": 1,
            "deletedAt": null,
            "_status": "published"
          },
          "mediaRefs": {}
        },
        {
          "data": {
            "_order": "a1",
            "title": "ColdLipolysis",
            "excerpt": "Short overview shown at the top of the case study and in SEO metadata.",
            "role": "Developer",
            "client": "Tiryaki İlaç LTD",
            "year": "2025",
            "primaryMedia": {
              "mode": "single",
              "source": "upload",
              "media": null,
              "imageUrl": null,
              "alt": null,
              "urlMeta": null,
              "thumbnailUrl": null
            },
            "detailMedia": {
              "mode": "single",
              "galleryLayout": "carousel",
              "items": []
            },
            "mediaMode": "single",
            "mediaSource": "upload",
            "image": null,
            "src": "/images/projects/ColdLipolysis.webp",
            "imageAlt": null,
            "srcMeta": {
              "src": "/images/projects/ColdLipolysis.webp",
              "width": 1200,
              "height": 4183,
              "blurDataURL": "data:image/webp;base64,UklGRnoAAABXRUJQVlA4IG4AAAAQBACdASoGABQAPt1cpkyopSOiMAgBEBuJbACdMoRwFf/gNnspWucDUAD8iUxkXL2OB6bJi38XWmx3JgqMDWMKOnTlOkgkX27fJaoD1bDrWyPVrudZzxFQzaEzy+tMBqADeVKk2raeP9FduKCAAA=="
            },
            "galleryLayout": "carousel",
            "gallery": [],
            "placeHolder": "/images/projects/thumb/ColdLipolysis.webp",
            "content": {
              "root": {
                "type": "root",
                "format": "",
                "indent": 0,
                "version": 1,
                "children": [
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "Rich-text case study with headings (Table of Contents), Code, Callout, and Media blocks. Leave empty when the project only links out externally.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  }
                ],
                "direction": null
              }
            },
            "url": "https://www.linkedin.com/in/etarikhi/details/projects/",
            "readMoreUrl": "",
            "meta": {
              "title": null,
              "description": null,
              "image": null,
              "canonicalUrl": null,
              "keywords": null,
              "ogTitle": null,
              "twitterCard": null,
              "ogDescription": null,
              "noIndex": false,
              "noFollow": false
            },
            "slug": "coldlipolysis",
            "categories": [
              "front-end",
              "back-end"
            ],
            "relatedSkills": [],
            "techStack": [],
            "readTime": 1,
            "deletedAt": null,
            "_status": "published"
          },
          "mediaRefs": {}
        },
        {
          "data": {
            "_order": "a2",
            "title": "DogalAsitane",
            "excerpt": "Short overview shown at the top of the case study and in SEO metadata.",
            "role": "Developer",
            "client": "Tiryaki İlaç LTD",
            "year": "2025",
            "primaryMedia": {
              "mode": "single",
              "source": "upload",
              "media": null,
              "imageUrl": null,
              "alt": null,
              "urlMeta": null,
              "thumbnailUrl": null
            },
            "detailMedia": {
              "mode": "single",
              "galleryLayout": "carousel",
              "items": []
            },
            "mediaMode": "single",
            "mediaSource": "upload",
            "image": null,
            "src": "/images/projects/DogalAsitane.webp",
            "imageAlt": null,
            "srcMeta": {
              "src": "/images/projects/DogalAsitane.webp",
              "width": 1200,
              "height": 2147,
              "blurDataURL": "data:image/webp;base64,UklGRngAAABXRUJQVlA4IGwAAADwAwCdASoLABQAPt1cpkyopSOiMAgBEBuJZACsACHZsnXW5kdmpeIAAPfSLvHeIgfj+EBCNINDuCLQ9Q5y7OyZNQimh+6mrCjezwHjbvsAZ1zh/XB9G24onJPeWwyHyj8LvB8H0YD8cjvMAAA="
            },
            "galleryLayout": "carousel",
            "gallery": [],
            "placeHolder": "/images/projects/thumb/DogalAsitane.webp",
            "content": {
              "root": {
                "type": "root",
                "format": "",
                "indent": 0,
                "version": 1,
                "children": [
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "Rich-text case study with headings (Table of Contents), Code, Callout, and Media blocks. Leave empty when the project only links out externally.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  }
                ],
                "direction": null
              }
            },
            "url": "https://www.linkedin.com/in/etarikhi/details/projects/",
            "readMoreUrl": "",
            "meta": {
              "title": null,
              "description": null,
              "image": null,
              "canonicalUrl": null,
              "keywords": null,
              "ogTitle": null,
              "twitterCard": null,
              "ogDescription": null,
              "noIndex": false,
              "noFollow": false
            },
            "slug": "dogalasitane",
            "categories": [
              "front-end"
            ],
            "relatedSkills": [],
            "techStack": [],
            "readTime": 1,
            "deletedAt": null,
            "_status": "published"
          },
          "mediaRefs": {}
        },
        {
          "data": {
            "_order": "a3",
            "title": "IceTherapy",
            "excerpt": "Short overview shown at the top of the case study and in SEO metadata.",
            "role": "Developer",
            "client": "Tiryaki İlaç LTD",
            "year": "2025",
            "primaryMedia": {
              "mode": "single",
              "source": "upload",
              "media": null,
              "imageUrl": null,
              "alt": null,
              "urlMeta": null,
              "thumbnailUrl": null
            },
            "detailMedia": {
              "mode": "single",
              "galleryLayout": "carousel",
              "items": []
            },
            "mediaMode": "single",
            "mediaSource": "upload",
            "image": null,
            "src": "/images/projects/IceTherapy.webp",
            "imageAlt": null,
            "srcMeta": {
              "src": "/images/projects/IceTherapy.webp",
              "width": 1200,
              "height": 4067,
              "blurDataURL": "data:image/webp;base64,UklGRmgAAABXRUJQVlA4IFwAAAAwBACdASoGABQAPt1cpkyopSOiMAgBEBuJQBOmUDX/wHkn349X4NRCxYAA/uDEa8rD+ssfkcIz2PR1CjdRE7xXrpFfggGR0MNcBTF1m+U0GrcHeWZHGZC8Q6EYAA=="
            },
            "galleryLayout": "carousel",
            "gallery": [],
            "placeHolder": "/images/projects/thumb/IceTherapy.webp",
            "content": {
              "root": {
                "type": "root",
                "format": "",
                "indent": 0,
                "version": 1,
                "children": [
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "Rich-text case study with headings (Table of Contents), Code, Callout, and Media blocks. Leave empty when the project only links out externally.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  }
                ],
                "direction": null
              }
            },
            "url": "https://www.linkedin.com/in/etarikhi/details/projects/",
            "readMoreUrl": "",
            "meta": {
              "title": null,
              "description": null,
              "image": null,
              "canonicalUrl": null,
              "keywords": null,
              "ogTitle": null,
              "twitterCard": null,
              "ogDescription": null,
              "noIndex": false,
              "noFollow": false
            },
            "slug": "icetherapy",
            "categories": [
              "front-end",
              "back-end"
            ],
            "relatedSkills": [],
            "techStack": [],
            "readTime": 1,
            "deletedAt": null,
            "_status": "published"
          },
          "mediaRefs": {}
        },
        {
          "data": {
            "_order": "a4",
            "title": "Egzador",
            "excerpt": "Short overview shown at the top of the case study and in SEO metadata.",
            "role": "Developer",
            "client": "Other",
            "year": "2025",
            "primaryMedia": {
              "mode": "single",
              "source": "upload",
              "media": null,
              "imageUrl": null,
              "alt": null,
              "urlMeta": null,
              "thumbnailUrl": null
            },
            "detailMedia": {
              "mode": "single",
              "galleryLayout": "carousel",
              "items": []
            },
            "mediaMode": "single",
            "mediaSource": "upload",
            "image": null,
            "src": "/images/projects/Egzador.webp",
            "imageAlt": null,
            "srcMeta": null,
            "galleryLayout": "carousel",
            "gallery": [],
            "placeHolder": "/images/projects/thumb/Egzador.webp",
            "content": {
              "root": {
                "type": "root",
                "format": "",
                "indent": 0,
                "version": 1,
                "children": [
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "Rich-text case study with headings (Table of Contents), Code, Callout, and Media blocks. Leave empty when the project only links out externally.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  }
                ],
                "direction": null
              }
            },
            "url": "https://www.linkedin.com/in/etarikhi/details/projects/",
            "readMoreUrl": "",
            "meta": {
              "title": null,
              "description": null,
              "image": null,
              "canonicalUrl": null,
              "keywords": null,
              "ogTitle": null,
              "twitterCard": null,
              "ogDescription": null,
              "noIndex": false,
              "noFollow": false
            },
            "slug": "egzador",
            "categories": [
              "front-end",
              "back-end"
            ],
            "relatedSkills": [],
            "techStack": [],
            "readTime": 1,
            "deletedAt": null,
            "_status": "published"
          },
          "mediaRefs": {}
        },
        {
          "data": {
            "_order": "a5",
            "title": "SepiWhite",
            "excerpt": "Short overview shown at the top of the case study and in SEO metadata.",
            "role": "Developer",
            "client": "Other",
            "year": "2025",
            "primaryMedia": {
              "mode": "single",
              "source": "upload",
              "media": null,
              "imageUrl": null,
              "alt": null,
              "urlMeta": null,
              "thumbnailUrl": null
            },
            "detailMedia": {
              "mode": "single",
              "galleryLayout": "carousel",
              "items": []
            },
            "mediaMode": "single",
            "mediaSource": "upload",
            "image": null,
            "src": "/images/projects/SepiWhite.webp",
            "imageAlt": null,
            "srcMeta": null,
            "galleryLayout": "carousel",
            "gallery": [],
            "placeHolder": "/images/projects/thumb/SepiWhite.webp",
            "content": {
              "root": {
                "type": "root",
                "format": "",
                "indent": 0,
                "version": 1,
                "children": [
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "Rich-text case study with headings (Table of Contents), Code, Callout, and Media blocks. Leave empty when the project only links out externally.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  }
                ],
                "direction": null
              }
            },
            "url": "https://www.linkedin.com/in/etarikhi/details/projects/",
            "readMoreUrl": "",
            "meta": {
              "title": null,
              "description": null,
              "image": null,
              "canonicalUrl": null,
              "keywords": null,
              "ogTitle": null,
              "twitterCard": null,
              "ogDescription": null,
              "noIndex": false,
              "noFollow": false
            },
            "slug": "sepiwhite",
            "categories": [
              "front-end",
              "back-end"
            ],
            "relatedSkills": [],
            "techStack": [],
            "readTime": 1,
            "deletedAt": null,
            "_status": "published"
          },
          "mediaRefs": {}
        },
        {
          "data": {
            "_order": "a6",
            "title": "AnemonTerapi",
            "excerpt": "Short overview shown at the top of the case study and in SEO metadata.",
            "role": "Developer",
            "client": "Other",
            "year": "2025",
            "primaryMedia": {
              "mode": "single",
              "source": "upload",
              "media": null,
              "imageUrl": null,
              "alt": null,
              "urlMeta": null,
              "thumbnailUrl": null
            },
            "detailMedia": {
              "mode": "single",
              "galleryLayout": "carousel",
              "items": []
            },
            "mediaMode": "single",
            "mediaSource": "upload",
            "image": null,
            "src": "/images/projects/AnemonTerapi.webp",
            "imageAlt": null,
            "srcMeta": null,
            "galleryLayout": "carousel",
            "gallery": [],
            "placeHolder": "/images/projects/thumb/AnemonTerapi.webp",
            "content": {
              "root": {
                "type": "root",
                "format": "",
                "indent": 0,
                "version": 1,
                "children": [
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "Rich-text case study with headings (Table of Contents), Code, Callout, and Media blocks. Leave empty when the project only links out externally.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  }
                ],
                "direction": null
              }
            },
            "url": "https://www.linkedin.com/in/etarikhi/details/projects/",
            "readMoreUrl": "",
            "meta": {
              "title": null,
              "description": null,
              "image": null,
              "canonicalUrl": null,
              "keywords": null,
              "ogTitle": null,
              "twitterCard": null,
              "ogDescription": null,
              "noIndex": false,
              "noFollow": false
            },
            "slug": "anemonterapi",
            "categories": [
              "front-end",
              "back-end"
            ],
            "relatedSkills": [],
            "techStack": [],
            "readTime": 1,
            "deletedAt": null,
            "_status": "published"
          },
          "mediaRefs": {}
        },
        {
          "data": {
            "_order": "a7",
            "title": "CaddePanel",
            "excerpt": "Short overview shown at the top of the case study and in SEO metadata.",
            "role": "Developer",
            "client": "Other",
            "year": "2025",
            "primaryMedia": {
              "mode": "single",
              "source": "upload",
              "media": null,
              "imageUrl": null,
              "alt": null,
              "urlMeta": null,
              "thumbnailUrl": null
            },
            "detailMedia": {
              "mode": "single",
              "galleryLayout": "carousel",
              "items": []
            },
            "mediaMode": "single",
            "mediaSource": "upload",
            "image": null,
            "src": "/images/projects/CaddePanel.webp",
            "imageAlt": null,
            "srcMeta": null,
            "galleryLayout": "carousel",
            "gallery": [],
            "placeHolder": "/images/projects/thumb/CaddePanel.webp",
            "content": {
              "root": {
                "type": "root",
                "format": "",
                "indent": 0,
                "version": 1,
                "children": [
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "Rich-text case study with headings (Table of Contents), Code, Callout, and Media blocks. Leave empty when the project only links out externally.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  }
                ],
                "direction": null
              }
            },
            "url": "https://www.linkedin.com/in/etarikhi/details/projects/",
            "readMoreUrl": "",
            "meta": {
              "title": null,
              "description": null,
              "image": null,
              "canonicalUrl": null,
              "keywords": null,
              "ogTitle": null,
              "twitterCard": null,
              "ogDescription": null,
              "noIndex": false,
              "noFollow": false
            },
            "slug": "caddepanel",
            "categories": [
              "front-end",
              "back-end",
              "cms-crm"
            ],
            "relatedSkills": [],
            "techStack": [],
            "readTime": 1,
            "deletedAt": null,
            "_status": "published"
          },
          "mediaRefs": {}
        },
        {
          "data": {
            "_order": "a8",
            "title": "Evona-Kozmetik",
            "excerpt": "Short overview shown at the top of the case study and in SEO metadata.",
            "role": "Developer",
            "client": "Other",
            "year": "2025",
            "primaryMedia": {
              "mode": "single",
              "source": "upload",
              "media": null,
              "imageUrl": null,
              "alt": null,
              "urlMeta": null,
              "thumbnailUrl": null
            },
            "detailMedia": {
              "mode": "single",
              "galleryLayout": "carousel",
              "items": []
            },
            "mediaMode": "single",
            "mediaSource": "upload",
            "image": null,
            "src": "/images/projects/Evona-Kozmetik.webp",
            "imageAlt": null,
            "srcMeta": null,
            "galleryLayout": "carousel",
            "gallery": [],
            "placeHolder": "/images/projects/thumb/Evona-Kozmetik.webp",
            "content": {
              "root": {
                "type": "root",
                "format": "",
                "indent": 0,
                "version": 1,
                "children": [
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "Rich-text case study with headings (Table of Contents), Code, Callout, and Media blocks. Leave empty when the project only links out externally.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  }
                ],
                "direction": null
              }
            },
            "url": "https://www.linkedin.com/in/etarikhi/details/projects/",
            "readMoreUrl": "",
            "meta": {
              "title": null,
              "description": null,
              "image": null,
              "canonicalUrl": null,
              "keywords": null,
              "ogTitle": null,
              "twitterCard": null,
              "ogDescription": null,
              "noIndex": false,
              "noFollow": false
            },
            "slug": "evona-kozmetik",
            "categories": [
              "front-end",
              "back-end"
            ],
            "relatedSkills": [],
            "techStack": [],
            "readTime": 1,
            "deletedAt": null,
            "_status": "published"
          },
          "mediaRefs": {}
        },
        {
          "data": {
            "_order": "a9",
            "title": "AlyaPanel",
            "excerpt": "Short overview shown at the top of the case study and in SEO metadata.",
            "role": "Developer",
            "client": "Tiryaki İlaç LTD",
            "year": "2025",
            "primaryMedia": {
              "mode": "single",
              "source": "upload",
              "media": null,
              "imageUrl": null,
              "alt": null,
              "urlMeta": null,
              "thumbnailUrl": null
            },
            "detailMedia": {
              "mode": "single",
              "galleryLayout": "carousel",
              "items": []
            },
            "mediaMode": "single",
            "mediaSource": "upload",
            "image": null,
            "src": "/images/projects/AlyaPanel.webp",
            "imageAlt": null,
            "srcMeta": {
              "src": "/images/projects/AlyaPanel.webp",
              "width": 1200,
              "height": 1323,
              "blurDataURL": "data:image/webp;base64,UklGRogAAABXRUJQVlA4IHwAAADQBACdASoSABQAPt1YqU8opKOiMBgIARAbiUAWo2mINQTSqeYSFuGDdsRunxqkAAD+hAszATr5q+YEakdixFBYfj21YDvs3Vi9M0YdZmVmqLRgTxjTA81iM+COnvGT7sPLbCSgwGVUzenVPTjHA2AbCTO63jeWqmEROAAA"
            },
            "galleryLayout": "carousel",
            "gallery": [],
            "placeHolder": "/images/projects/thumb/AlyaPanel.webp",
            "content": {
              "root": {
                "type": "root",
                "format": "",
                "indent": 0,
                "version": 1,
                "children": [
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "Rich-text case study with headings (Table of Contents), Code, Callout, and Media blocks. Leave empty when the project only links out externally.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  }
                ],
                "direction": null
              }
            },
            "url": "https://www.linkedin.com/in/etarikhi/details/projects/",
            "readMoreUrl": "",
            "meta": {
              "title": null,
              "description": null,
              "image": null,
              "canonicalUrl": null,
              "keywords": null,
              "ogTitle": null,
              "twitterCard": null,
              "ogDescription": null,
              "noIndex": false,
              "noFollow": false
            },
            "slug": "alyapanel",
            "categories": [
              "front-end",
              "back-end",
              "cms-crm"
            ],
            "relatedSkills": [],
            "techStack": [],
            "readTime": 1,
            "deletedAt": null,
            "_status": "published"
          },
          "mediaRefs": {}
        },
        {
          "data": {
            "_order": "aai",
            "title": "NatureGenome",
            "excerpt": "Short overview shown at the top of the case study and in SEO metadata.",
            "role": "Developer",
            "client": "Other",
            "year": "2025",
            "primaryMedia": {
              "mode": "single",
              "source": "upload",
              "media": null,
              "imageUrl": null,
              "alt": null,
              "urlMeta": null,
              "thumbnailUrl": null
            },
            "detailMedia": {
              "mode": "single",
              "galleryLayout": "carousel",
              "items": []
            },
            "mediaMode": "single",
            "mediaSource": "upload",
            "image": null,
            "src": "/images/projects/NatureGenome.webp",
            "imageAlt": null,
            "srcMeta": null,
            "galleryLayout": "carousel",
            "gallery": [],
            "placeHolder": "/images/projects/thumb/NatureGenome.webp",
            "content": {
              "root": {
                "type": "root",
                "format": "",
                "indent": 0,
                "version": 1,
                "children": [
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "Rich-text case study with headings (Table of Contents), Code, Callout, and Media blocks. Leave empty when the project only links out externally.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  }
                ],
                "direction": null
              }
            },
            "url": "https://www.linkedin.com/in/etarikhi/details/projects/",
            "readMoreUrl": "",
            "meta": {
              "title": null,
              "description": null,
              "image": null,
              "canonicalUrl": null,
              "keywords": null,
              "ogTitle": null,
              "twitterCard": null,
              "ogDescription": null,
              "noIndex": false,
              "noFollow": false
            },
            "slug": "naturegenome",
            "categories": [
              "front-end",
              "back-end"
            ],
            "relatedSkills": [],
            "techStack": [],
            "readTime": 1,
            "deletedAt": null,
            "_status": "published"
          },
          "mediaRefs": {}
        },
        {
          "data": {
            "_order": "ac",
            "title": "WinterHoney",
            "excerpt": "Short overview shown at the top of the case study and in SEO metadata.",
            "role": "Developer",
            "client": "Tiryaki İlaç LTD",
            "year": "2025",
            "primaryMedia": {
              "mode": "single",
              "source": "upload",
              "media": null,
              "imageUrl": null,
              "alt": null,
              "urlMeta": null,
              "thumbnailUrl": null
            },
            "detailMedia": {
              "mode": "single",
              "galleryLayout": "carousel",
              "items": []
            },
            "mediaMode": "single",
            "mediaSource": "upload",
            "image": null,
            "src": "/images/projects/WinterHoney.webp",
            "imageAlt": null,
            "srcMeta": {
              "src": "/images/projects/WinterHoney.webp",
              "width": 1200,
              "height": 5551,
              "blurDataURL": "data:image/webp;base64,UklGRmoAAABXRUJQVlA4IF4AAADwAwCdASoEABQAPt1gp00opaOiMAgBEBuJbACdMoMYPX9A4yx0jFAAAPZCn15OcRNhOMTNkkjnkn/dll3teuCFu3THNimgXHmb1tYwj8P/Elpg9SabEJVlmnQ2hAAA"
            },
            "galleryLayout": "carousel",
            "gallery": [],
            "placeHolder": "/images/projects/thumb/WinterHoney.webp",
            "content": {
              "root": {
                "type": "root",
                "format": "",
                "indent": 0,
                "version": 1,
                "children": [
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "Rich-text case study with headings (Table of Contents), Code, Callout, and Media blocks. Leave empty when the project only links out externally.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  }
                ],
                "direction": null
              }
            },
            "url": "https://www.linkedin.com/in/etarikhi/details/projects/",
            "readMoreUrl": "",
            "meta": {
              "title": null,
              "description": null,
              "image": null,
              "canonicalUrl": null,
              "keywords": null,
              "ogTitle": null,
              "twitterCard": null,
              "ogDescription": null,
              "noIndex": false,
              "noFollow": false
            },
            "slug": "winterhoney",
            "categories": [
              "front-end",
              "back-end"
            ],
            "relatedSkills": [],
            "techStack": [],
            "readTime": 1,
            "deletedAt": null,
            "_status": "published"
          },
          "mediaRefs": {}
        },
        {
          "data": {
            "_order": "ad",
            "title": "ProximaAkademi",
            "excerpt": "Short overview shown at the top of the case study and in SEO metadata.",
            "role": "Developer",
            "client": "Other",
            "year": "2025",
            "primaryMedia": {
              "mode": "single",
              "source": "upload",
              "media": null,
              "imageUrl": null,
              "alt": null,
              "urlMeta": null,
              "thumbnailUrl": null
            },
            "detailMedia": {
              "mode": "single",
              "galleryLayout": "carousel",
              "items": []
            },
            "mediaMode": "single",
            "mediaSource": "upload",
            "image": null,
            "src": "/images/projects/ProximaAkademi.webp",
            "imageAlt": null,
            "srcMeta": null,
            "galleryLayout": "carousel",
            "gallery": [],
            "placeHolder": "/images/projects/thumb/ProximaAkademi.webp",
            "content": {
              "root": {
                "type": "root",
                "format": "",
                "indent": 0,
                "version": 1,
                "children": [
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "Rich-text case study with headings (Table of Contents), Code, Callout, and Media blocks. Leave empty when the project only links out externally.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  }
                ],
                "direction": null
              }
            },
            "url": "https://www.linkedin.com/in/etarikhi/details/projects/",
            "readMoreUrl": "",
            "meta": {
              "title": null,
              "description": null,
              "image": null,
              "canonicalUrl": null,
              "keywords": null,
              "ogTitle": null,
              "twitterCard": null,
              "ogDescription": null,
              "noIndex": false,
              "noFollow": false
            },
            "slug": "proximaakademi",
            "categories": [
              "front-end",
              "back-end",
              "cms-crm"
            ],
            "relatedSkills": [],
            "techStack": [],
            "readTime": 1,
            "deletedAt": null,
            "_status": "published"
          },
          "mediaRefs": {}
        },
        {
          "data": {
            "_order": "ae",
            "title": "ARKBlog",
            "excerpt": "Short overview shown at the top of the case study and in SEO metadata.",
            "role": "Developer",
            "client": "Other",
            "year": "2025",
            "primaryMedia": {
              "mode": "single",
              "source": "upload",
              "media": null,
              "imageUrl": null,
              "alt": null,
              "urlMeta": null,
              "thumbnailUrl": null
            },
            "detailMedia": {
              "mode": "single",
              "galleryLayout": "carousel",
              "items": []
            },
            "mediaMode": "single",
            "mediaSource": "upload",
            "image": null,
            "src": "/images/projects/ARKBlog.webp",
            "imageAlt": null,
            "srcMeta": null,
            "galleryLayout": "carousel",
            "gallery": [],
            "placeHolder": "/images/projects/thumb/ARKBlog.webp",
            "content": {
              "root": {
                "type": "root",
                "format": "",
                "indent": 0,
                "version": 1,
                "children": [
                  {
                    "type": "paragraph",
                    "format": "",
                    "indent": 0,
                    "version": 1,
                    "children": [
                      {
                        "mode": "normal",
                        "text": "Rich-text case study with headings (Table of Contents), Code, Callout, and Media blocks. Leave empty when the project only links out externally.",
                        "type": "text",
                        "style": "",
                        "detail": 0,
                        "format": 0,
                        "version": 1
                      }
                    ],
                    "direction": null,
                    "textStyle": "",
                    "textFormat": 0
                  }
                ],
                "direction": null
              }
            },
            "url": "https://www.linkedin.com/in/etarikhi/details/projects/",
            "readMoreUrl": "",
            "meta": {
              "title": null,
              "description": null,
              "image": null,
              "canonicalUrl": null,
              "keywords": null,
              "ogTitle": null,
              "twitterCard": null,
              "ogDescription": null,
              "noIndex": false,
              "noFollow": false
            },
            "slug": "arkblog",
            "categories": [
              "front-end"
            ],
            "relatedSkills": [],
            "techStack": [],
            "readTime": 1,
            "deletedAt": null,
            "_status": "published"
          },
          "mediaRefs": {}
        }
      ]
    }
  ],
  "globals": [
    {
      "slug": "header",
      "data": {
        "sureName": "Amir v.Tarikhi",
        "profileImage": null,
        "imageUrl": "/images/profile.webp",
        "requestCV": "https://api.whatsapp.com/send/?phone=905525700850",
        "professionTexts": [
          "Full-Stack Senior PHP Developer",
          "Junior Laravel - NodeJS Developer",
          "Automation Panel Developer",
          "E-Commerce CMS - CRM Developer",
          "SEO Manager and Consultant"
        ],
        "articlesHeader": {
          "eyebrow": "Engineering Journal & Notes",
          "headingOverride": null,
          "subtitleOverride": null,
          "backgroundPreset": "constellation-canvas",
          "accentTone": "gold-copper",
          "defaultLayout": "magazine",
          "showSearch": true,
          "showFilters": true,
          "showStatsBar": true,
          "showRssLink": true
        },
        "projectsHeader": {
          "eyebrow": "Selected Architecture & Builds",
          "headingOverride": null,
          "subtitleOverride": null,
          "backgroundPreset": "blueprint-spotlight",
          "accentTone": "amber-slate",
          "defaultLayout": "showcase",
          "showSearch": true,
          "showCategoryFilters": true,
          "showTechFilters": true,
          "showStatsBar": true
        },
        "articleDetailHeader": {
          "eyebrow": "Engineering Article",
          "backgroundPreset": "constellation-canvas",
          "accentTone": "amber-slate",
          "showBreadcrumbs": true,
          "showShareActions": true,
          "showSectionJumpDock": true,
          "showStickyToc": true,
          "showRelatedArticles": true
        },
        "projectDetailHeader": {
          "eyebrow": "Engineering Case Study",
          "backgroundPreset": "blueprint-spotlight",
          "accentTone": "cyan-gold",
          "showBreadcrumbs": true,
          "showSpecDock": true,
          "showTechLinks": true,
          "showStickySidebar": true,
          "showRelatedProjects": true
        }
      },
      "mediaRefs": {}
    },
    {
      "slug": "site-settings",
      "data": {
        "siteName": "Amir v.Tarikhi Live Resume",
        "ownerName": "Amir v.Tarikhi",
        "locale": "en_US",
        "themeColor": "#da9100",
        "siteTitle": "Amir v.Tarikhi Live Resume | Full-Stack Senior Web Developer",
        "metaDescription": "Senior PHP, JavaScript & MySQL, Mid. React & Next.js, Jr. Node.js & Laravel, E-Commerce CMS, WordPress, WooCommerce & Shopify Developer ..",
        "keywords": "Senior Web Developer, Full-Stack Developer, PHP Developer, JavaScript Developer, Next.js Developer, React.js Developer, Shopify Developer, MySQL Developer, Full-Stack Senior PHP Developer, Automation Panel Developer, E-Commerce CMS Developer, SEO Manager and Consultant",
        "ogTitle": "Amir v.Tarikhi Live Resume | Full-Stack Senior Web Developer",
        "ogDescription": "Full-Stack Senior PHP Developer, Automation Panel Developer, E-Commerce CMS Developer, SEO Manager and Consultant",
        "ogImage": null,
        "ogImageUrl": "/images/profile.webp",
        "allowIndexing": true,
        "twitterSite": null,
        "twitterCreator": null,
        "verification": {
          "googleSiteVerification": null,
          "bingVerification": null,
          "yandexVerification": null
        },
        "articlesHubSeo": {
          "metaTitle": null,
          "keywords": null,
          "metaDescription": null,
          "ogImage": null,
          "noIndex": false
        },
        "projectsHubSeo": {
          "metaTitle": null,
          "keywords": null,
          "metaDescription": null,
          "ogImage": null,
          "noIndex": false
        },
        "jobTitle": "Senior Full-Stack Web Developer",
        "knowsAboutSkills": [],
        "knowsAbout": [],
        "worksFor": {
          "name": null,
          "url": null
        },
        "alumniOf": [],
        "address": {
          "streetAddress": "34805, Beykoz, Istanbul, Turkey",
          "addressLocality": "Istanbul, Turkey",
          "addressRegion": "Beykoz",
          "postalCode": "34805"
        },
        "hero": {
          "greeting": "I'm",
          "requestCvLabel": "Request CV"
        },
        "servicesSection": {
          "heading": "My Services"
        },
        "skillsSection": {
          "heading": "Skills & Experience",
          "skillsSubheading": "My Skills",
          "intro": "Some of my top skills listed as below.",
          "experienceTabLabel": "Experience",
          "educationTabLabel": "Education"
        },
        "certificatesSection": {
          "heading": "Recent Certificates",
          "viewCertificateLabel": "View Certificate →",
          "ctaLabel": "All Certificates >",
          "ctaUrl": "https://www.linkedin.com/in/etarikhi/details/certifications/"
        },
        "projectsSection": {
          "heading": "My Projects",
          "allFilterLabel": "All Projects",
          "archiveDescription": "Selected projects, engineering case studies, and full-stack builds.",
          "searchPlaceholder": "Search projects by title, tech stack, or role…",
          "caseStudyLabel": "Case study",
          "backToProjectsLabel": "Back to projects",
          "liveProjectLabel": "Visit live project",
          "notFoundTitle": "Project not found",
          "notFoundDescription": "This project does not exist, or it has no case-study page on this site."
        },
        "articlesSection": {
          "heading": "Latest Articles",
          "readOnSiteLabel": "Read on this site",
          "featuredBadgeLabel": "Featured",
          "ctaLabel": "All Articles >",
          "ctaUrl": "/articles",
          "archiveDescription": "Articles, engineering notes, and guides.",
          "searchPlaceholder": "Search articles by title or topic…",
          "backToArticlesLabel": "Back to articles",
          "externalPublicationLabel": "Originally published at",
          "notFoundTitle": "Article not found",
          "notFoundDescription": "This article does not exist, or it has no page on this site."
        },
        "footerLabels": {
          "socialPrompt": "Get connected with me on social networks:",
          "profilesHeading": "My Profiles",
          "contactHeading": "Contact"
        }
      },
      "mediaRefs": {}
    },
    {
      "slug": "navigation",
      "data": {
        "brand": {
          "text": "eTarikhi",
          "href": "/"
        },
        "skipToContentLabel": "Skip to Content",
        "items": [
          {
            "label": "Home",
            "href": "/",
            "position": "left",
            "enabled": true,
            "openInNewTab": false
          },
          {
            "label": "Articles",
            "href": "/articles",
            "position": "left",
            "enabled": true,
            "openInNewTab": true
          },
          {
            "label": "Projects",
            "href": "/projects",
            "position": "left",
            "enabled": true,
            "openInNewTab": true
          },
          {
            "label": "Services",
            "href": "/#service",
            "position": "left",
            "enabled": true,
            "openInNewTab": false
          },
          {
            "label": "Products",
            "href": "/#project",
            "position": "right",
            "enabled": true,
            "openInNewTab": false
          },
          {
            "label": "Skills",
            "href": "/#skill",
            "position": "right",
            "enabled": true,
            "openInNewTab": false
          },
          {
            "label": "About",
            "href": "/#about",
            "position": "right",
            "enabled": true,
            "openInNewTab": false
          },
          {
            "label": "Contact",
            "href": "#contact",
            "position": "right",
            "enabled": true,
            "openInNewTab": false
          }
        ]
      },
      "mediaRefs": {}
    },
    {
      "slug": "footer",
      "data": {
        "socialLinks": [
          {
            "platform": "facebook",
            "url": "https://www.facebook.com/etarikhi",
            "iconName": "faFacebookF",
            "ariaLabel": "Facebook"
          },
          {
            "platform": "twitter",
            "url": "https://www.twitter.com/eTarikhi",
            "iconName": "faXTwitter",
            "ariaLabel": "Twitter"
          },
          {
            "platform": "instagram",
            "url": "https://www.instagram.com/eTarikhi",
            "iconName": "faInstagram",
            "ariaLabel": "Instagram"
          },
          {
            "platform": "linkedin",
            "url": "https://www.linkedin.com/in/eTarikhi",
            "iconName": "faLinkedin",
            "ariaLabel": "LinkedIn"
          },
          {
            "platform": "github",
            "url": "https://www.github.com/eTarikhi",
            "iconName": "faGithub",
            "ariaLabel": "Github"
          },
          {
            "platform": "whatsapp",
            "url": "https://api.whatsapp.com/send/?phone=905525700850",
            "iconName": "faWhatsapp",
            "ariaLabel": "Whatsapp"
          }
        ],
        "roles": {
          "fullName": "Amir v.Tarikhi",
          "footerRoles": [
            "Senior PHP Developer",
            "Junior NodeJS Developer",
            "Junior Laravel Developer",
            "E-Commerce CRM Developer",
            "Automation Panel Developer",
            "SEO Manager and Consultant"
          ]
        },
        "profiles": [
          {
            "name": "freelancer.com",
            "url": "https://www.freelancer.com/u/ETarikhi"
          },
          {
            "name": "upwork.com",
            "url": "https://upwork.com/freelancers/~01ecd833bdd6892456"
          },
          {
            "name": "fiverr.com",
            "url": "https://www.fiverr.com/etarikhi"
          },
          {
            "name": "themeforest.net",
            "url": "https://themeforest.net/user/etarikhi"
          }
        ],
        "contactInfo": [
          {
            "type": "address",
            "iconName": "faHome",
            "content": "34805, Istanbul, Turkey",
            "isLink": null,
            "url": null,
            "className": "text-white"
          },
          {
            "type": "email",
            "iconName": "faEnvelope",
            "content": "etarikhi@gmail.com",
            "isLink": true,
            "url": "mailto:etarikhi@gmail.com",
            "className": "text-white"
          },
          {
            "type": "phone",
            "iconName": "faPhoneFlip",
            "content": "+90 552 570 0850",
            "isLink": true,
            "url": "tel:00905525700850",
            "className": "text-white"
          },
          {
            "type": "whatsapp",
            "iconName": "faWhatsappc",
            "content": "Direct Whatsapp Call",
            "isLink": true,
            "url": "https://call.whatsapp.com/voice/LvPt9J2VKYrXpvqfPBwdH3",
            "className": "text-secondary"
          }
        ],
        "hiringCta": {
          "label": "Hiring Me ..",
          "url": "/contact"
        },
        "copyRight": {
          "year": 2026,
          "website": "vTarikhi.com",
          "url": "#"
        }
      },
      "mediaRefs": {}
    },
    {
      "slug": "custom-code",
      "data": {
        "metaTags": [],
        "linkTags": [],
        "headCode": {
          "enabled": true,
          "scope": "all"
        },
        "customCss": {
          "enabled": true,
          "scope": "all"
        },
        "afterFooter": {
          "enabled": true,
          "scope": "all"
        },
        "bodyStart": {
          "enabled": true,
          "scope": "all"
        },
        "bodyEnd": {
          "enabled": true,
          "scope": "all",
          "strategy": "afterInteractive"
        },
        "enabled": true,
        "skipInPreview": true
      },
      "mediaRefs": {}
    },
    {
      "slug": "payload-jobs-stats",
      "data": {},
      "mediaRefs": {}
    }
  ]
}

const SEED_CONTEXT = {
  skipRevalidate: true,
  skipAuditLog: true,
} as const

async function buildMediaIdLookup(payload: Payload): Promise<Map<string, number | string>> {
  const map = new Map<string, number | string>()
  try {
    const res = await payload.find({
      collection: 'media' as CollectionSlug,
      depth: 0,
      limit: 500,
      overrideAccess: true,
    })
    for (const doc of res.docs) {
      const record = doc as unknown as { id: number | string; filename?: string | null }
      if (record.filename) {
        map.set(record.filename, record.id)
      }
    }
  } catch {
    // Media collection empty or unavailable
  }
  return map
}

export async function seedDatabaseSnapshot(payload: Payload): Promise<{
  seededCollections: number
  seededDocuments: number
  seededGlobals: number
}> {
  const mediaByFilename = await buildMediaIdLookup(payload)
  let seededDocuments = 0

  for (const group of SNAPSHOT_DATA.collections) {
    for (const entry of group.items) {
      const data: Record<string, unknown> = { ...entry.data }
      for (const [field, filename] of Object.entries(entry.mediaRefs)) {
        const resolvedId = mediaByFilename.get(filename)
        if (resolvedId !== undefined) {
          data[field] = resolvedId
        }
      }

      const keyField = group.upsertKey
      const keyVal = keyField ? data[keyField] : undefined

      if (keyField && typeof keyVal === 'string' && keyVal.length > 0) {
        const existing = await payload.find({
          collection: group.slug as CollectionSlug,
          where: { [keyField]: { equals: keyVal } },
          limit: 1,
          depth: 0,
          overrideAccess: true,
        })
        if (existing.docs[0]) {
          await payload.update({
            collection: group.slug as CollectionSlug,
            id: existing.docs[0].id,
            data: data as never,
            depth: 0,
            overrideAccess: true,
            context: SEED_CONTEXT,
          })
          seededDocuments += 1
          continue
        }
      }

      await payload.create({
        collection: group.slug as CollectionSlug,
        data: data as never,
        depth: 0,
        overrideAccess: true,
        context: SEED_CONTEXT,
      })
      seededDocuments += 1
    }
  }

  let seededGlobals = 0
  for (const globalEntry of SNAPSHOT_DATA.globals) {
    const data: Record<string, unknown> = { ...globalEntry.data }
    for (const [field, filename] of Object.entries(globalEntry.mediaRefs)) {
      const resolvedId = mediaByFilename.get(filename)
      if (resolvedId !== undefined) {
        data[field] = resolvedId
      }
    }
    await payload.updateGlobal({
      slug: globalEntry.slug as GlobalSlug,
      data: data as never,
      depth: 0,
      overrideAccess: true,
      context: SEED_CONTEXT,
    })
    seededGlobals += 1
  }

  return {
    seededCollections: SNAPSHOT_DATA.collections.length,
    seededDocuments,
    seededGlobals,
  }
}
