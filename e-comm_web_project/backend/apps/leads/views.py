from rest_framework import generics, permissions
from .models import ContactInquiry
from .serializers import ContactInquirySerializer

class ContactInquiryCreateView(generics.CreateAPIView):
    """
    POST /api/leads/contact/
    Allows ANY user (even guests) to submit a contact form.
    """
    queryset = ContactInquiry.objects.all()
    serializer_class = ContactInquirySerializer
    permission_classes = [permissions.AllowAny]
