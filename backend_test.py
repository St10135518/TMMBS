#!/usr/bin/env python3
"""
TMMBS Backend API Testing Suite
Tests all backend endpoints for the TMMBS consulting website
"""

import requests
import json
import time
from datetime import datetime
import uuid

# Configuration
BACKEND_URL = "https://tmmbs-consult.preview.emergentagent.com/api"
TIMEOUT = 30

class TMBSBackendTester:
    def __init__(self):
        self.results = {
            "contact_form": {"passed": 0, "failed": 0, "details": []},
            "newsletter": {"passed": 0, "failed": 0, "details": []},
            "admin": {"passed": 0, "failed": 0, "details": []},
            "overall": {"passed": 0, "failed": 0}
        }
        
    def log_result(self, category, test_name, passed, details=""):
        """Log test result"""
        status = "PASS" if passed else "FAIL"
        print(f"[{status}] {category} - {test_name}")
        if details:
            print(f"    Details: {details}")
        
        self.results[category]["passed" if passed else "failed"] += 1
        self.results[category]["details"].append({
            "test": test_name,
            "status": status,
            "details": details
        })
        
    def test_contact_form_api(self):
        """Test Contact Form API endpoints"""
        print("\n=== TESTING CONTACT FORM API ===")
        
        # Test 1: Valid contact form submission with all fields
        try:
            test_data = {
                "name": "Sarah Johnson",
                "email": "sarah.johnson@testcorp.com",
                "phone": "+27101234567",
                "company": "Test Corporation Ltd",
                "message": "I need consulting services for business strategy and digital transformation. Please contact me to discuss our requirements."
            }
            
            response = requests.post(f"{BACKEND_URL}/contact", 
                                   json=test_data, 
                                   timeout=TIMEOUT)
            
            if response.status_code == 200:
                data = response.json()
                if data.get("success") and "Contact form submitted successfully" in data.get("message", ""):
                    self.log_result("contact_form", "Valid submission with all fields", True, 
                                  f"Response: {data.get('message')}")
                else:
                    self.log_result("contact_form", "Valid submission with all fields", False, 
                                  f"Unexpected response: {data}")
            else:
                self.log_result("contact_form", "Valid submission with all fields", False, 
                              f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_result("contact_form", "Valid submission with all fields", False, str(e))
        
        # Test 2: Valid contact form submission without optional company field
        try:
            test_data = {
                "name": "Michael Chen",
                "email": "michael.chen@freelancer.com",
                "phone": "+27987654321",
                "message": "I'm interested in your financial consulting services for my startup."
            }
            
            response = requests.post(f"{BACKEND_URL}/contact", 
                                   json=test_data, 
                                   timeout=TIMEOUT)
            
            if response.status_code == 200:
                data = response.json()
                if data.get("success"):
                    self.log_result("contact_form", "Valid submission without company", True, 
                                  f"Response: {data.get('message')}")
                else:
                    self.log_result("contact_form", "Valid submission without company", False, 
                                  f"Unexpected response: {data}")
            else:
                self.log_result("contact_form", "Valid submission without company", False, 
                              f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_result("contact_form", "Valid submission without company", False, str(e))
        
        # Test 3: Invalid email format
        try:
            test_data = {
                "name": "Invalid Email Test",
                "email": "invalid-email-format",
                "phone": "+27123456789",
                "message": "Test message"
            }
            
            response = requests.post(f"{BACKEND_URL}/contact", 
                                   json=test_data, 
                                   timeout=TIMEOUT)
            
            # Should return 422 for validation error
            if response.status_code == 422:
                self.log_result("contact_form", "Invalid email validation", True, 
                              "Correctly rejected invalid email format")
            else:
                self.log_result("contact_form", "Invalid email validation", False, 
                              f"Expected 422, got {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_result("contact_form", "Invalid email validation", False, str(e))
        
        # Test 4: Missing required fields
        try:
            test_data = {
                "name": "Missing Fields Test",
                "email": "test@example.com"
                # Missing phone and message
            }
            
            response = requests.post(f"{BACKEND_URL}/contact", 
                                   json=test_data, 
                                   timeout=TIMEOUT)
            
            # Should return 422 for validation error
            if response.status_code == 422:
                self.log_result("contact_form", "Missing required fields validation", True, 
                              "Correctly rejected missing required fields")
            else:
                self.log_result("contact_form", "Missing required fields validation", False, 
                              f"Expected 422, got {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_result("contact_form", "Missing required fields validation", False, str(e))
    
    def test_newsletter_api(self):
        """Test Newsletter Subscription API endpoints"""
        print("\n=== TESTING NEWSLETTER API ===")
        
        # Test 1: Valid newsletter subscription
        try:
            test_email = f"newsletter.test.{int(time.time())}@example.com"
            test_data = {"email": test_email}
            
            response = requests.post(f"{BACKEND_URL}/newsletter/subscribe", 
                                   json=test_data, 
                                   timeout=TIMEOUT)
            
            if response.status_code == 200:
                data = response.json()
                if data.get("success") and "Successfully subscribed" in data.get("message", ""):
                    self.log_result("newsletter", "Valid subscription", True, 
                                  f"Response: {data.get('message')}")
                else:
                    self.log_result("newsletter", "Valid subscription", False, 
                                  f"Unexpected response: {data}")
            else:
                self.log_result("newsletter", "Valid subscription", False, 
                              f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_result("newsletter", "Valid subscription", False, str(e))
        
        # Test 2: Duplicate email subscription
        try:
            duplicate_email = "duplicate.test@example.com"
            test_data = {"email": duplicate_email}
            
            # First subscription
            response1 = requests.post(f"{BACKEND_URL}/newsletter/subscribe", 
                                    json=test_data, 
                                    timeout=TIMEOUT)
            
            # Second subscription (duplicate)
            response2 = requests.post(f"{BACKEND_URL}/newsletter/subscribe", 
                                    json=test_data, 
                                    timeout=TIMEOUT)
            
            if response2.status_code == 200:
                data = response2.json()
                if data.get("success") and "already subscribed" in data.get("message", ""):
                    self.log_result("newsletter", "Duplicate email handling", True, 
                                  f"Response: {data.get('message')}")
                else:
                    self.log_result("newsletter", "Duplicate email handling", False, 
                                  f"Unexpected response: {data}")
            else:
                self.log_result("newsletter", "Duplicate email handling", False, 
                              f"HTTP {response2.status_code}: {response2.text}")
                
        except Exception as e:
            self.log_result("newsletter", "Duplicate email handling", False, str(e))
        
        # Test 3: Invalid email format
        try:
            test_data = {"email": "invalid-email-format"}
            
            response = requests.post(f"{BACKEND_URL}/newsletter/subscribe", 
                                   json=test_data, 
                                   timeout=TIMEOUT)
            
            # Should return 422 for validation error
            if response.status_code == 422:
                self.log_result("newsletter", "Invalid email validation", True, 
                              "Correctly rejected invalid email format")
            else:
                self.log_result("newsletter", "Invalid email validation", False, 
                              f"Expected 422, got {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_result("newsletter", "Invalid email validation", False, str(e))
    
    def test_admin_endpoints(self):
        """Test Admin endpoints"""
        print("\n=== TESTING ADMIN ENDPOINTS ===")
        
        # Test 1: Get all contact form submissions
        try:
            response = requests.get(f"{BACKEND_URL}/contact/all", timeout=TIMEOUT)
            
            if response.status_code == 200:
                data = response.json()
                if data.get("success") and "data" in data:
                    contacts = data["data"]
                    self.log_result("admin", "Get all contacts", True, 
                                  f"Retrieved {len(contacts)} contact submissions")
                    
                    # Check if data is sorted by date (most recent first)
                    if len(contacts) > 1:
                        dates_sorted = True
                        for i in range(len(contacts) - 1):
                            if contacts[i].get("submitted_at", "") < contacts[i + 1].get("submitted_at", ""):
                                dates_sorted = False
                                break
                        
                        if dates_sorted:
                            self.log_result("admin", "Contacts sorted by date", True, 
                                          "Contacts properly sorted by submission date")
                        else:
                            self.log_result("admin", "Contacts sorted by date", False, 
                                          "Contacts not properly sorted by date")
                else:
                    self.log_result("admin", "Get all contacts", False, 
                                  f"Unexpected response structure: {data}")
            else:
                self.log_result("admin", "Get all contacts", False, 
                              f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_result("admin", "Get all contacts", False, str(e))
        
        # Test 2: Get all newsletter subscriptions
        try:
            response = requests.get(f"{BACKEND_URL}/newsletter/all", timeout=TIMEOUT)
            
            if response.status_code == 200:
                data = response.json()
                if data.get("success") and "data" in data:
                    subscribers = data["data"]
                    self.log_result("admin", "Get all newsletter subscribers", True, 
                                  f"Retrieved {len(subscribers)} newsletter subscriptions")
                    
                    # Check if data is sorted by date (most recent first)
                    if len(subscribers) > 1:
                        dates_sorted = True
                        for i in range(len(subscribers) - 1):
                            if subscribers[i].get("subscribed_at", "") < subscribers[i + 1].get("subscribed_at", ""):
                                dates_sorted = False
                                break
                        
                        if dates_sorted:
                            self.log_result("admin", "Subscribers sorted by date", True, 
                                          "Subscribers properly sorted by subscription date")
                        else:
                            self.log_result("admin", "Subscribers sorted by date", False, 
                                          "Subscribers not properly sorted by date")
                else:
                    self.log_result("admin", "Get all newsletter subscribers", False, 
                                  f"Unexpected response structure: {data}")
            else:
                self.log_result("admin", "Get all newsletter subscribers", False, 
                              f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_result("admin", "Get all newsletter subscribers", False, str(e))
    
    def test_database_persistence(self):
        """Test that data is properly stored and persisted in MongoDB"""
        print("\n=== TESTING DATABASE PERSISTENCE ===")
        
        # Submit a unique contact form and verify it appears in admin endpoint
        try:
            unique_id = str(uuid.uuid4())[:8]
            test_data = {
                "name": f"Database Test User {unique_id}",
                "email": f"dbtest.{unique_id}@example.com",
                "phone": "+27111222333",
                "company": "Database Test Corp",
                "message": f"This is a database persistence test message {unique_id}"
            }
            
            # Submit contact form
            submit_response = requests.post(f"{BACKEND_URL}/contact", 
                                          json=test_data, 
                                          timeout=TIMEOUT)
            
            if submit_response.status_code == 200:
                # Wait a moment for database write
                time.sleep(1)
                
                # Retrieve all contacts
                get_response = requests.get(f"{BACKEND_URL}/contact/all", timeout=TIMEOUT)
                
                if get_response.status_code == 200:
                    data = get_response.json()
                    contacts = data.get("data", [])
                    
                    # Look for our test submission
                    found = False
                    for contact in contacts:
                        if contact.get("email") == test_data["email"]:
                            found = True
                            break
                    
                    if found:
                        self.log_result("admin", "Contact form database persistence", True, 
                                      f"Contact form data properly stored and retrieved")
                    else:
                        self.log_result("admin", "Contact form database persistence", False, 
                                      f"Submitted contact form not found in database")
                else:
                    self.log_result("admin", "Contact form database persistence", False, 
                                  f"Failed to retrieve contacts: {get_response.status_code}")
            else:
                self.log_result("admin", "Contact form database persistence", False, 
                              f"Failed to submit contact form: {submit_response.status_code}")
                
        except Exception as e:
            self.log_result("admin", "Contact form database persistence", False, str(e))
    
    def run_all_tests(self):
        """Run all backend tests"""
        print("Starting TMMBS Backend API Testing Suite")
        print(f"Backend URL: {BACKEND_URL}")
        print("=" * 60)
        
        # Run all test suites
        self.test_contact_form_api()
        self.test_newsletter_api()
        self.test_admin_endpoints()
        self.test_database_persistence()
        
        # Calculate overall results
        for category in ["contact_form", "newsletter", "admin"]:
            self.results["overall"]["passed"] += self.results[category]["passed"]
            self.results["overall"]["failed"] += self.results[category]["failed"]
        
        # Print summary
        self.print_summary()
        
        return self.results
    
    def print_summary(self):
        """Print test results summary"""
        print("\n" + "=" * 60)
        print("TEST RESULTS SUMMARY")
        print("=" * 60)
        
        for category in ["contact_form", "newsletter", "admin"]:
            passed = self.results[category]["passed"]
            failed = self.results[category]["failed"]
            total = passed + failed
            
            print(f"\n{category.upper().replace('_', ' ')}:")
            print(f"  Passed: {passed}/{total}")
            print(f"  Failed: {failed}/{total}")
            
            if failed > 0:
                print("  Failed Tests:")
                for detail in self.results[category]["details"]:
                    if detail["status"] == "FAIL":
                        print(f"    - {detail['test']}: {detail['details']}")
        
        total_passed = self.results["overall"]["passed"]
        total_failed = self.results["overall"]["failed"]
        total_tests = total_passed + total_failed
        
        print(f"\nOVERALL RESULTS:")
        print(f"  Total Tests: {total_tests}")
        print(f"  Passed: {total_passed}")
        print(f"  Failed: {total_failed}")
        print(f"  Success Rate: {(total_passed/total_tests*100):.1f}%" if total_tests > 0 else "  Success Rate: 0%")
        
        if total_failed == 0:
            print("\n🎉 ALL TESTS PASSED! Backend APIs are working correctly.")
        else:
            print(f"\n⚠️  {total_failed} test(s) failed. Please review the issues above.")

if __name__ == "__main__":
    tester = TMBSBackendTester()
    results = tester.run_all_tests()