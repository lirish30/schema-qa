from typing import Tuple, Dict, Any
from app.services.extractor import extract_visible_entities

PAGE_TYPES = [
    "product_detail",
    "product_variant_group",
    "breadcrumb",
    "organization",
    "website",
    "webpage",
    "article",
    "faqpage",
    "qapage"
]

def classify_page_type(url: str, html: str, page_type_hint: str = None) -> Tuple[str, str]:
    """
    Returns (page_type, confidence)
    Confidence: 'high', 'medium', 'low'
    """
    if page_type_hint and page_type_hint in PAGE_TYPES:
        return page_type_hint, "high"
        
    # Deterministic heuristics based on html and url
    entities = extract_visible_entities(html)
    
    # URL Heuristics
    lower_url = url.lower()
    if "/product/" in lower_url or "/p/" in lower_url or lower_url.endswith(".html"):
        if "sku" in html.lower() or "add to cart" in html.lower() or "price" in html.lower():
            return "product_detail", "high"
            
    if "/blog/" in lower_url or "/article/" in lower_url:
        return "article", "high"
        
    if "faq" in lower_url:
        return "faqpage", "medium"
        
    # If no strong match, default to webpage
    # In a full production app, this would use meta tags (e.g., og:type) heavily
    return "webpage", "low"
