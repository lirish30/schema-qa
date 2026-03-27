from typing import Dict, Any, List

def validate_graphs(existing_array: List[Dict[str, Any]], expected_type: str, visible_entities: Dict[str, Any]) -> List[Dict[str, Any]]:
    """
    Core validation logic: Syntax, Schema logic, Google features, Visible content.
    """
    issues = []
    types_found = [item.get('@type') for item in existing_array if isinstance(item, dict)]
    
    if expected_type not in types_found and expected_type != "webpage":
        issues.append({
            "family": "missing_required",
            "severity": "ERROR",
            "explanation": f"Missing required root node {expected_type} for this page type.",
            "evidence": {"found_types": types_found},
            "remediation_step": f"Wrap your main entity in a {expected_type} block."
        })
        
    if expected_type == "product_detail":
        h1 = visible_entities.get("h1", "").lower()
        if h1:
            name_found = False
            for item in existing_array:
                if item.get("@type") == "Product" and isinstance(item.get("name"), str) and h1 in item.get("name").lower():
                    name_found = True
                    break
            if not name_found and "Product" in types_found:
                issues.append({
                    "family": "content_mismatch",
                    "severity": "WARNING",
                    "explanation": "The H1 on the page does not match the Product Name in JSON-LD.",
                    "evidence": {"h1": h1},
                    "remediation_step": "Ensure Product name strictly mimics text shown to users."
                })
                
    return issues

def calculate_score(issues: List[Dict[str, Any]]) -> int:
    score = 100
    for issue in issues:
        if issue["severity"] == "ERROR":
            score -= 20
        elif issue["severity"] == "WARNING":
            score -= 5
    return max(0, score)
