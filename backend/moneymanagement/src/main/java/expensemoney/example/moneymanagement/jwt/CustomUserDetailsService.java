package expensemoney.example.moneymanagement.jwt;

import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import expensemoney.example.moneymanagement.entity.Customer;
import expensemoney.example.moneymanagement.repository.CustomerRepository;
import lombok.RequiredArgsConstructor;

import java.util.Collections;

@Service
@RequiredArgsConstructor
public class CustomUserDetailsService implements UserDetailsService {

    private final CustomerRepository customerRepository;

    @Override
    public UserDetails loadUserByUsername(String email)
            throws UsernameNotFoundException {

        Customer customer = customerRepository.findByEmail(email)
                .orElseThrow(() ->
                        new UsernameNotFoundException("Customer Not Found"));

        return new User(
                customer.getEmail(),
                customer.getPassword(),
                Collections.singletonList(
                        new SimpleGrantedAuthority("ROLE_USER"))
        );
    }
}